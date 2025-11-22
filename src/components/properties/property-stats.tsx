import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Bed, Bath, Ruler, Home } from 'lucide-react'

interface PropertyStatsProps {
    price: number
    currency: string
    type: string
    bedrooms: number
    bathrooms: number
    sizeSqft: number
    category: string
}

export function PropertyStats({
    price,
    currency,
    type,
    bedrooms,
    bathrooms,
    sizeSqft,
    category,
}: PropertyStatsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="text-3xl font-bold">
                        {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: currency || 'USD',
                        }).format(Number(price))}
                    </p>
                    <Badge className="mt-2">{type}</Badge>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-medium">{bedrooms} Beds</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-medium">{bathrooms} Baths</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-medium">{sizeSqft} sqft</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Home className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-medium">{category}</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
