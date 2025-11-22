'use server'

import { prisma as db } from '@/lib/db'
import { CreatePropertySchema, PropertyFilters, UpdatePropertySchema } from '@/types/property'
import { Prisma } from '@prisma/client'
import { revalidatePath } from 'next/cache'

export async function getProperties(filters: PropertyFilters = {}) {
    try {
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

        const properties = await db.property.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        })

        return { success: true, data: properties }
    } catch (error) {
        console.error('Failed to fetch properties:', error)
        return { success: false, error: 'Failed to fetch properties' }
    }
}

export async function getPropertyById(id: string) {
    try {
        const property = await db.property.findUnique({
            where: { id },
            include: {
                units: true,
                documents: true,
            },
        })

        if (!property) {
            return { success: false, error: 'Property not found' }
        }

        return { success: true, data: property }
    } catch (error) {
        console.error('Failed to fetch property:', error)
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
