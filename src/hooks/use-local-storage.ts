'use client'

import { useEffect, useState, useCallback } from 'react'
import { z } from 'zod'

export interface UseLocalStorageOptions<T> {
    schema?: z.ZodSchema<T>
    serialize?: (value: T) => string
    deserialize?: (value: string) => T
}

export function useLocalStorage<T>(
    key: string,
    initialValue: T,
    options: UseLocalStorageOptions<T> = {}
) {
    // Initialize state with value from localStorage or initial value
    const [storedValue, setStoredValue] = useState<T>(() => {
        // SSR: return initial value on server
        if (typeof window === 'undefined') {
            return initialValue
        }

        try {
            const item = window.localStorage.getItem(key)

            if (!item) {
                return initialValue
            }

            // Deserialize
            const parsed = options.deserialize
                ? options.deserialize(item)
                : JSON.parse(item)

            // Validate with schema if provided
            if (options.schema) {
                const validated = options.schema.safeParse(parsed)
                if (validated.success) {
                    return validated.data
                } else {
                    console.warn(`LocalStorage validation failed for key "${key}":`, validated.error)
                    return initialValue
                }
            }

            return parsed
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error)
            return initialValue
        }
    })

    // Update localStorage when state changes
    const setValue = useCallback(
        (value: T | ((val: T) => T)) => {
            try {
                // Allow value to be a function for same API as useState
                const valueToStore = value instanceof Function ? value(storedValue) : value

                // Validate with schema if provided
                if (options.schema) {
                    const validated = options.schema.safeParse(valueToStore)
                    if (!validated.success) {
                        console.error(`LocalStorage validation failed for key "${key}":`, validated.error)
                        return
                    }
                }

                // Update state
                setStoredValue(valueToStore)

                // Save to localStorage
                if (typeof window !== 'undefined') {
                    const serialized = options.serialize
                        ? options.serialize(valueToStore)
                        : JSON.stringify(valueToStore)
                    window.localStorage.setItem(key, serialized)
                }
            } catch (error) {
                console.error(`Error setting localStorage key "${key}":`, error)
            }
        },
        [key, storedValue, options]
    )

    // Remove from localStorage
    const removeValue = useCallback(() => {
        try {
            setStoredValue(initialValue)
            if (typeof window !== 'undefined') {
                window.localStorage.removeItem(key)
            }
        } catch (error) {
            console.error(`Error removing localStorage key "${key}":`, error)
        }
    }, [key, initialValue])

    // Listen for changes in other tabs/windows
    useEffect(() => {
        if (typeof window === 'undefined') {
            return
        }

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === key && e.newValue !== null) {
                try {
                    const parsed = options.deserialize
                        ? options.deserialize(e.newValue)
                        : JSON.parse(e.newValue)

                    if (options.schema) {
                        const validated = options.schema.safeParse(parsed)
                        if (validated.success) {
                            setStoredValue(validated.data)
                        }
                    } else {
                        setStoredValue(parsed)
                    }
                } catch (error) {
                    console.error(`Error parsing storage event for key "${key}":`, error)
                }
            } else if (e.key === key && e.newValue === null) {
                setStoredValue(initialValue)
            }
        }

        window.addEventListener('storage', handleStorageChange)
        return () => window.removeEventListener('storage', handleStorageChange)
    }, [key, initialValue, options])

    return [storedValue, setValue, removeValue] as const
}
