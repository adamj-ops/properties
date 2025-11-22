import { getPropertyById } from '@/actions/property'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, Edit, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PropertyGallery } from '@/components/properties/property-gallery'
import { PropertyInfo } from '@/components/properties/property-info'
import { PropertyStats } from '@/components/properties/property-stats'
import { PropertyLocation } from '@/components/properties/property-location'

interface PropertyDetailsPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function PropertyDetailsPage({
    params,
}: PropertyDetailsPageProps) {
    const resolvedParams = await params
    const { data: property } = await getPropertyById(resolvedParams.id)

    if (!property) {
        notFound()
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/dashboard/properties">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{property.name}</h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>
                                {property.address}, {property.city}, {property.state} {property.zip}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-base">
                        {property.status}
                    </Badge>
                    <Button asChild>
                        <Link href={`/dashboard/properties/${property.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <PropertyGallery images={property.images} name={property.name} />
                    <PropertyInfo
                        description={property.description}
                        amenities={property.amenities}
                    />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <PropertyStats
                        price={Number(property.price)}
                        currency={property.currency || 'USD'}
                        type={property.type || 'Rent'}
                        bedrooms={property.bedrooms || 0}
                        bathrooms={property.bathrooms || 0}
                        sizeSqft={property.sizeSqft || 0}
                        category={property.category || 'Other'}
                    />
                    <PropertyLocation
                        address={property.address}
                        city={property.city}
                        state={property.state}
                        zip={property.zip}
                        country={property.country}
                    />
                </div>
            </div>
        </div>
    )
}
