export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back to your property management overview.</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Placeholder for stats cards */}
                <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                    <div className="text-sm font-medium text-muted-foreground">Total Properties</div>
                    <div className="text-2xl font-bold">0</div>
                </div>
                <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                    <div className="text-sm font-medium text-muted-foreground">Active Leases</div>
                    <div className="text-2xl font-bold">0</div>
                </div>
                <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                    <div className="text-sm font-medium text-muted-foreground">Open Work Orders</div>
                    <div className="text-2xl font-bold">0</div>
                </div>
                <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                    <div className="text-sm font-medium text-muted-foreground">Occupancy Rate</div>
                    <div className="text-2xl font-bold">0%</div>
                </div>
            </div>
        </div>
    )
}
