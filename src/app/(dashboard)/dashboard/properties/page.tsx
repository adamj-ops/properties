import { getProperties } from '@/actions/property'
import { DataTable } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { columns } from './columns'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { PropertyFilters } from '@/components/properties/property-filters'
import { PropertyFilters as FilterTypes } from '@/types/property'

interface PageProps {
    searchParams: FilterTypes
}

export default async function PropertiesPage({ searchParams }: PageProps) {
    const { data: properties } = await getProperties(searchParams)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
                    <p className="text-muted-foreground">
                        Manage your real estate portfolio
                    </p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/properties/new">
                        <Plus className="mr-2 h-4 w-4" /> Add Property
                    </Link>
                </Button>
            </div>

            <PropertyFilters />
            <DataTable columns={columns} data={properties || []} />
        </div>
    )
}
