'use server'

import { prisma as db } from '@/lib/db'
import { CreatePropertySchema, PropertyFilters, UpdatePropertySchema } from '@/types/property'
import { Prisma } from '@prisma/client'
import { revalidatePath } from 'next/cache'

export async function getProperties(filters: PropertyFilters = {}) {
    console.log('[getProperties] Starting with filters:', filters)
    
    try {
        // Test database connection first
        console.log('[getProperties] Testing database connection...')
        await db.$connect()
        console.log('[getProperties] Database connected successfully')

        const where: Prisma.PropertyWhereInput = {
            // Basic filters
            ...(filters.search && {
                OR: [
                    { name: { contains: filters.search, mode: 'insensitive' } },
                    { city: { contains: filters.search, mode: 'insensitive' } },
                    { address: { contains: filters.search, mode: 'insensitive' } },
                ],
            }),
            ...(filters.type && { type: filters.type }),
            ...(filters.category && { category: filters.category }),
            ...(filters.status && { status: filters.status }),
            ...(filters.city && { city: { contains: filters.city, mode: 'insensitive' } }),
            ...(filters.country && { country: filters.country }),

            // Range filters
            ...(filters.minPrice && { price: { gte: filters.minPrice } }),
            ...(filters.maxPrice && { price: { lte: filters.maxPrice } }),
            ...(filters.bedrooms && { bedrooms: { gte: filters.bedrooms } }),
            ...(filters.bathrooms && { bathrooms: { gte: filters.bathrooms } }),

            // Array filters
            ...(filters.amenities && filters.amenities.length > 0 && {
                amenities: { hasEvery: filters.amenities }
            }),
        }

        console.log('[getProperties] Querying properties with where:', JSON.stringify(where, null, 2))
        const properties = await db.property.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        })
        console.log(`[getProperties] Found ${properties.length} properties`)

        // Convert Decimal to number for client components
        const serialized = properties.map(p => ({
            ...p,
            price: p.price ? Number(p.price) : null,
        }))

        console.log('[getProperties] Successfully serialized properties')
        return { success: true, data: serialized }
    } catch (error) {
        console.error('[getProperties] Error occurred:', error)
        console.error('[getProperties] Error stack:', error instanceof Error ? error.stack : 'No stack trace')
        console.error('[getProperties] Error details:', {
            name: error instanceof Error ? error.name : 'Unknown',
            message: error instanceof Error ? error.message : String(error),
        })
        
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Failed to fetch properties',
            data: []
        }
    }
}

export async function getPropertyById(id: string) {
    console.log('[getPropertyById] Fetching property with id:', id)
    
    try {
        const property = await db.property.findUnique({
            where: { id },
            include: {
                units: true,
                documents: true,
            },
        })

        if (!property) {
            console.log('[getPropertyById] Property not found:', id)
            return { success: false, error: 'Property not found' }
        }

        // Serialize Decimal fields
        const serializedProperty = {
            ...property,
            price: property.price ? Number(property.price) : null,
            units: property.units.map(unit => ({
                ...unit,
                bathrooms: unit.bathrooms ? Number(unit.bathrooms) : 0,
            })),
        }

        console.log('[getPropertyById] Successfully fetched and serialized property')
        return { success: true, data: serializedProperty }
    } catch (error) {
        console.error('[getPropertyById] Error occurred:', error)
        return { success: false, error: 'Failed to fetch property' }
    }
}

export async function createProperty(data: CreatePropertySchema, organizationId: string) {
    try {
        const property = await db.property.create({
            data: {
                ...data,
                organizationId,
            },
        })

        revalidatePath('/dashboard/properties')
        return { success: true, data: property }
    } catch (error) {
        console.error('Failed to create property:', error)
        return { success: false, error: 'Failed to create property' }
    }
}

export async function updateProperty(data: UpdatePropertySchema) {
    try {
        const { id, ...updates } = data

        const property = await db.property.update({
            where: { id },
            data: updates,
        })

        revalidatePath('/dashboard/properties')
        revalidatePath(`/dashboard/properties/${id}`)
        return { success: true, data: property }
    } catch (error) {
        console.error('Failed to update property:', error)
        return { success: false, error: 'Failed to update property' }
    }
}

export async function deleteProperty(id: string) {
    try {
        await db.property.delete({
            where: { id },
        })

        revalidatePath('/dashboard/properties')
        return { success: true }
    } catch (error) {
        console.error('Failed to delete property:', error)
        return { success: false, error: 'Failed to delete property' }
    }
}
