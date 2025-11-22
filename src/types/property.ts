import { Property } from '@prisma/client'

export type PropertyType = 'Rent' | 'Sale' | 'Sold'
export type PropertyCategory = 'Villa' | 'Residence' | 'Apartment' | 'Bungalow' | 'Penthouse' | 'Other'
export type PropertyStatus = 'Active' | 'Pending' | 'Archived' | 'Draft'

export interface PropertyFilters {
    search?: string
    minPrice?: number
    maxPrice?: number
    bedrooms?: number
    bathrooms?: number
    type?: PropertyType
    category?: PropertyCategory
    status?: PropertyStatus
    city?: string
    country?: string
    amenities?: string[]
}

export interface CreatePropertySchema {
    name: string
    description?: string
    type: PropertyType
    category: PropertyCategory
    status?: PropertyStatus

    // Location
    address: string
    address2?: string
    city: string
    state: string
    zip: string
    country: string

    // Financials
    price: number
    currency?: string

    // Specs
    bedrooms: number
    bathrooms: number
    sizeSqft: number
    floors?: number
    yearBuilt?: number

    // Media
    image?: string
    images?: string[]
    amenities?: string[]
}

export interface UpdatePropertySchema extends Partial<CreatePropertySchema> {
    id: string
}

// Extended Property type with any computed fields if needed
export interface PropertyWithDetails extends Property {
    // Add relations here if needed, e.g.
    // owner: User
}
