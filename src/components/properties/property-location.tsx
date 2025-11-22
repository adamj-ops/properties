import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PropertyLocationProps {
    address: string
    city: string
    state: string
    zip: string
    country: string
}

export function PropertyLocation({ address, city, state, zip, country }: PropertyLocationProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Location</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="aspect-square bg-muted rounded-md flex items-center justify-center">
                    <p className="text-muted-foreground">Map View</p>
                </div>
                <div className="mt-4 space-y-1">
                    <p className="font-medium">{address}</p>
                    <p className="text-muted-foreground">
                        {city}, {state} {zip}
                    </p>
                    <p className="text-muted-foreground">{country}</p>
                </div>
            </CardContent>
        </Card>
    )
}
