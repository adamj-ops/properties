import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user || (session.user as any).role !== "SUPER_ADMIN") {
        redirect("/dashboard")
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">System administration and management</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">Total Organizations</h3>
                    <p className="text-3xl font-bold">0</p>
                </div>
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">Total Users</h3>
                    <p className="text-3xl font-bold">0</p>
                </div>
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">Total Properties</h3>
                    <p className="text-3xl font-bold">0</p>
                </div>
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">System Health</h3>
                    <p className="text-3xl font-bold text-green-600">Good</p>
                </div>
            </div>
        </div>
    )
}
