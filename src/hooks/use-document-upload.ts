'use client'

import { useState, useCallback } from 'react'
import { toast } from 'sonner'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB default
const ACCEPTED_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/jpg',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

export interface UseDocumentUploadOptions {
    maxFiles?: number
    maxFileSize?: number // bytes
    acceptedFileTypes?: string[]
    onUploadStart?: (files: File[]) => void
    onProgress?: (progress: number) => void
    onUploadComplete?: (uploads: UploadedDocument[]) => void
    onError?: (error: UploadError) => void
}

export interface UploadedDocument {
    id: string
    name: string
    size: number
    type: string
    url: string
    s3Key: string
    uploadedAt: Date
}

export interface UploadError {
    type: 'size' | 'type' | 'network' | 'server'
    message: string
    file?: string
}

interface UploadState {
    uploading: boolean
    progress: number
    files: UploadedDocument[]
    errors: UploadError[]
}

export function useDocumentUpload(options: UseDocumentUploadOptions = {}) {
    const [state, setState] = useState<UploadState>({
        uploading: false,
        progress: 0,
        files: [],
        errors: [],
    })

    const validateFiles = useCallback(
        (files: File[]): { valid: File[]; errors: UploadError[] } => {
            const valid: File[] = []
            const errors: UploadError[] = []

            const maxSize = options.maxFileSize || MAX_FILE_SIZE
            const acceptedTypes = options.acceptedFileTypes || ACCEPTED_TYPES
            const maxFiles = options.maxFiles || 10

            if (files.length > maxFiles) {
                errors.push({
                    type: 'size',
                    message: `Maximum ${maxFiles} files allowed`,
                })
                return { valid, errors }
            }

            files.forEach((file) => {
                // Check file size
                if (file.size > maxSize) {
                    errors.push({
                        type: 'size',
                        message: `${file.name} exceeds ${maxSize / 1024 / 1024}MB`,
                        file: file.name,
                    })
                    return
                }

                // Check file type
                if (!acceptedTypes.includes(file.type)) {
                    errors.push({
                        type: 'type',
                        message: `${file.name} is not a supported file type`,
                        file: file.name,
                    })
                    return
                }

                valid.push(file)
            })

            return { valid, errors }
        },
        [options]
    )

    const upload = useCallback(
        async (files: File[]): Promise<UploadedDocument[]> => {
            // Validate files
            const { valid, errors } = validateFiles(files)

            if (errors.length > 0) {
                setState((prev) => ({ ...prev, errors }))
                errors.forEach((error) => {
                    toast.error(error.message)
                })
                return []
            }

            setState((prev) => ({ ...prev, uploading: true, progress: 0, errors: [] }))
            options.onUploadStart?.(valid)

            const uploaded: UploadedDocument[] = []

            try {
                // Upload each file
                for (let i = 0; i < valid.length; i++) {
                    const file = valid[i]

                    // Get presigned URL from API
                    const presignedRes = await fetch('/api/documents/presigned-url', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            fileName: file.name,
                            fileType: file.type,
                            fileSize: file.size,
                        }),
                    })

                    if (!presignedRes.ok) {
                        throw new Error('Failed to get upload URL')
                    }

                    const { url, fields, documentId } = await presignedRes.json()

                    // Upload to S3 using presigned URL
                    const formData = new FormData()
                    Object.entries(fields).forEach(([key, value]) => {
                        formData.append(key, value as string)
                    })
                    formData.append('file', file)

                    const uploadRes = await fetch(url, {
                        method: 'POST',
                        body: formData,
                    })

                    if (!uploadRes.ok) {
                        throw new Error('Failed to upload file')
                    }

                    // Update progress
                    const progress = Math.round(((i + 1) / valid.length) * 100)
                    setState((prev) => ({ ...prev, progress }))
                    options.onProgress?.(progress)

                    // Get document details from API
                    const docRes = await fetch(`/api/documents/${documentId}`)
                    const document = await docRes.json()

                    uploaded.push(document)
                }

                setState((prev) => ({
                    ...prev,
                    uploading: false,
                    files: [...prev.files, ...uploaded],
                    progress: 100,
                }))

                options.onUploadComplete?.(uploaded)
                toast.success(`${uploaded.length} file(s) uploaded successfully`)

                return uploaded
            } catch (error) {
                const uploadError: UploadError = {
                    type: 'network',
                    message: error instanceof Error ? error.message : 'Upload failed',
                }

                setState((prev) => ({
                    ...prev,
                    uploading: false,
                    errors: [...prev.errors, uploadError],
                }))

                options.onError?.(uploadError)
                toast.error(uploadError.message)

                return []
            }
        },
        [validateFiles, options]
    )

    const removeFile = useCallback((id: string) => {
        setState((prev) => ({
            ...prev,
            files: prev.files.filter((f) => f.id !== id),
        }))
    }, [])

    const clearFiles = useCallback(() => {
        setState((prev) => ({ ...prev, files: [] }))
    }, [])

    const reset = useCallback(() => {
        setState({
            uploading: false,
            progress: 0,
            files: [],
            errors: [],
        })
    }, [])

    return {
        uploading: state.uploading,
        progress: state.progress,
        files: state.files,
        errors: state.errors,
        upload,
        removeFile,
        clearFiles,
        reset,
    }
}
