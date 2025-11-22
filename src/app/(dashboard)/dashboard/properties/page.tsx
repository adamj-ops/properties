import { getProperties } from '@/actions/property'
import { Button } from '@/components/ui/button'
import { columns } from './columns'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { PropertyFilters as FilterTypes } from '@/types/property'
import { PropertiesTable } from '@/components/properties/properties-table'
import { EmptyProperties } from '@/components/properties/empty-properties'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

interface PageProps {
    searchParams: Promise<FilterTypes>
}

export default async function PropertiesPage({ searchParams }: PageProps) {
    const resolvedParams = await searchParams
    
    let properties: any[] = []
    let error: string | null = null

    try {
        console.log('[PropertiesPage] Fetching properties with params:', resolvedParams)
        const result = await getProperties(resolvedParams)
        console.log('[PropertiesPage] Result:', result)
        
        if (result.success && result.data) {
            properties = result.data
        } else {
            error = result.error || 'Failed to fetch properties'
            console.error('[PropertiesPage] Error:', error)
        }
    } catch (err) {
        error = 'An unexpected error occurred while loading properties'
        console.error('[PropertiesPage] Exception:', err)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
                    <p className="text-muted-foreground">
                        Manage your real estate portfolio
                    </p>
                </div>
                <Button asChild className="w-full sm:w-auto">
                    <Link href="/dashboard/properties/new" aria-label="Add new property">
                        <Plus className="mr-2 h-4 w-4" /> Add Property
                    </Link>
                </Button>
            </div>

            {error ? (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : properties && properties.length > 0 ? (
                <PropertiesTable data={properties} />
            ) : (
                <EmptyProperties />
            )}
        </div>
    )
}
