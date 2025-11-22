import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PropertyInfoProps {
    description?: string | null
    amenities: string[]
}

export function PropertyInfo({ description, amenities }: PropertyInfoProps) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap text-muted-foreground">
                        {description || 'No description provided.'}
                    </p>
                </CardContent>
            </Card>

            {amenities && amenities.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Amenities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {amenities.map((amenity, index) => (
                                <Badge key={index} variant="secondary">
                                    {amenity}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
