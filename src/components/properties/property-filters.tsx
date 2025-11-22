'use client'

import { usePropertyFilters } from '@/hooks/use-property-filters'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

export function PropertyFilters() {
    const { filters, setFilter, clearFilters } = usePropertyFilters()

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2">
                <Input
                    placeholder="Search properties..."
                    value={filters.search || ''}
                    onChange={(e) => setFilter('search', e.target.value)}
                    className="h-8 w-[150px] lg:w-[250px]"
                />
                <Select
                    value={filters.type || 'all'}
                    onValueChange={(value) =>
                        setFilter('type', value === 'all' ? undefined : (value as any))
                    }
                >
                    <SelectTrigger className="h-8 w-[130px]">
                        <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Rent">Rent</SelectItem>
                        <SelectItem value="Sale">Sale</SelectItem>
                        <SelectItem value="Sold">Sold</SelectItem>
                    </SelectContent>
                </Select>
                <Select
                    value={filters.status || 'all'}
                    onValueChange={(value) =>
                        setFilter('status', value === 'all' ? undefined : (value as any))
                    }
                >
                    <SelectTrigger className="h-8 w-[130px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Archived">Archived</SelectItem>
                    </SelectContent>
                </Select>
                {(filters.search || filters.type || filters.status) && (
                    <Button
                        variant="ghost"
                        onClick={clearFilters}
                        className="h-8 px-2 lg:px-3"
                    >
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    )
}
