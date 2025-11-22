'use client'

import { useState, useEffect } from 'react'

interface ViewportSize {
    width: number
    height: number
}

export function useViewport(): ViewportSize {
    const [size, setSize] = useState<ViewportSize>(() => {
        // SSR: return default values on server
        if (typeof window === 'undefined') {
            return { width: 0, height: 0 }
        }
        return {
            width: window.innerWidth,
            height: window.innerHeight,
        }
    })

    useEffect(() => {
        if (typeof window === 'undefined') {
            return
        }

        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return size
}
