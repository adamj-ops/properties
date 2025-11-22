import { PropertyForm } from '@/components/properties/property-form'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { prisma as db } from '@/lib/db'

export default async function AddPropertyPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user) {
        redirect('/auth/login')
    }

    // Get user's organization
    const user = await db.user.findUnique({
        where: { id: session.user.id },
        select: { organizationId: true },
    })

    if (!user?.organizationId) {
        // Handle case where user has no organization
        // For now, redirect to dashboard or show error
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">No Organization Found</h2>
                    <p className="text-muted-foreground">
                        You need to belong to an organization to create properties.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Add Property</h1>
                <p className="text-muted-foreground">
                    Create a new property listing
                </p>
            </div>

            <PropertyForm organizationId={user.organizationId} />
        </div>
    )
}
