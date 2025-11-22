'use client'

import { useState, useCallback } from 'react'
import { toast } from 'sonner'

type CopiedValue = string | null
type CopyFn = (text: string) => Promise<boolean>

export function useClipboard(): [CopiedValue, CopyFn, () => void] {
    const [copiedText, setCopiedText] = useState<CopiedValue>(null)

    const copy: CopyFn = useCallback(async (text: string) => {
        if (!navigator?.clipboard) {
            toast.error('Clipboard not supported in this browser')
            return false
        }

        try {
            await navigator.clipboard.writeText(text)
            setCopiedText(text)
            toast.success('Text copied to clipboard')

            // Auto-reset after 2 seconds
            setTimeout(() => setCopiedText(null), 2000)

            return true
        } catch (error) {
            console.error('Copy failed:', error)
            setCopiedText(null)
            toast.error('Failed to copy text to clipboard')
            return false
        }
    }, [])

    const reset = useCallback(() => {
        setCopiedText(null)
    }, [])

    return [copiedText, copy, reset]
}
