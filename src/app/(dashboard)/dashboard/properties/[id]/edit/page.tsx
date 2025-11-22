import { PropertyForm } from '@/components/properties/property-form'
import { getPropertyById } from '@/actions/property'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

interface EditPropertyPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user) {
        redirect('/sign-in')
    }

    const resolvedParams = await params
    const { data: property } = await getPropertyById(resolvedParams.id)

    if (!property) {
        notFound()
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Edit Property</h1>
                <p className="text-muted-foreground">
                    Update your property details and information.
                </p>
            </div>

            <PropertyForm
                initialData={property}
                organizationId={(session.user as any).organizationId || undefined}
            />
        </div>
    )
}
