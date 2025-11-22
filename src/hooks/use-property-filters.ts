'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { PropertyFilters } from '@/types/property'

export function usePropertyFilters() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    // Parse current filters from URL
    const filters = useMemo<PropertyFilters>(() => {
        const params: PropertyFilters = {}

        if (searchParams.has('search')) {
            params.search = searchParams.get('search') || undefined
        }
        if (searchParams.has('minPrice')) {
            params.minPrice = Number(searchParams.get('minPrice'))
        }
        if (searchParams.has('maxPrice')) {
            params.maxPrice = Number(searchParams.get('maxPrice'))
        }
        if (searchParams.has('bedrooms')) {
            params.bedrooms = Number(searchParams.get('bedrooms'))
        }
        if (searchParams.has('bathrooms')) {
            params.bathrooms = Number(searchParams.get('bathrooms'))
        }
        if (searchParams.has('type')) {
            params.type = (searchParams.get('type') as any) || undefined
        }
        if (searchParams.has('category')) {
            params.category = (searchParams.get('category') as any) || undefined
        }
        if (searchParams.has('status')) {
            params.status = (searchParams.get('status') as any) || undefined
        }
        if (searchParams.has('city')) {
            params.city = searchParams.get('city') || undefined
        }
        if (searchParams.has('country')) {
            params.country = searchParams.get('country') || undefined
        }
        if (searchParams.has('amenities')) {
            params.amenities = searchParams.get('amenities')?.split(',')
        }

        return params
    }, [searchParams])

    // Update URL with new filters
    const updateFilters = useCallback(
        (newFilters: Partial<PropertyFilters>) => {
            const params = new URLSearchParams(searchParams.toString())

            // Update or remove each filter
            Object.entries(newFilters).forEach(([key, value]) => {
                if (value === undefined || value === null || value === '') {
                    params.delete(key)
                } else if (Array.isArray(value)) {
                    if (value.length === 0) {
                        params.delete(key)
                    } else {
                        params.set(key, value.join(','))
                    }
                } else {
                    params.set(key, String(value))
                }
            })

            router.push(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    // Set a single filter
    const setFilter = useCallback(
        <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
            updateFilters({ [key]: value })
        },
        [updateFilters]
    )

    // Clear all filters
    const clearFilters = useCallback(() => {
        router.push(pathname)
    }, [router, pathname])

    // Clear a specific filter
    const clearFilter = useCallback(
        (key: keyof PropertyFilters) => {
            const params = new URLSearchParams(searchParams.toString())
            params.delete(key)
            router.push(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    // Check if any filters are active
    const hasActiveFilters = useMemo(() => {
        return Object.keys(filters).length > 0
    }, [filters])

    return {
        filters,
        setFilter,
        updateFilters,
        clearFilters,
        clearFilter,
        hasActiveFilters,
    }
}
