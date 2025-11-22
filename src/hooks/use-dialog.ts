'use client'

import { useState, useCallback } from 'react'

export interface UseDialogOptions<T = unknown> {
    onOpen?: (data?: T) => void
    onClose?: () => void
    defaultOpen?: boolean
}

export function useDialog<T = unknown>(options: UseDialogOptions<T> = {}) {
    const [isOpen, setIsOpen] = useState(options.defaultOpen ?? false)
    const [data, setData] = useState<T | undefined>()

    const open = useCallback(
        (dialogData?: T) => {
            setData(dialogData)
            setIsOpen(true)
            options.onOpen?.(dialogData)
        },
        [options]
    )

    const close = useCallback(() => {
        setIsOpen(false)
        options.onClose?.()
        // Clear data after a short delay to allow exit animations
        setTimeout(() => setData(undefined), 200)
    }, [options])

    const toggle = useCallback(() => {
        if (isOpen) {
            close()
        } else {
            open()
        }
    }, [isOpen, open, close])

    return {
        isOpen,
        open,
        close,
        toggle,
        data,
    }
}
