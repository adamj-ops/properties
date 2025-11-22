import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function PortalPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user || (session.user as any).role !== "RESIDENT") {
        redirect("/dashboard")
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold">Resident Portal</h1>
                <p className="text-muted-foreground">Welcome to your resident portal</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">My Unit</h3>
                    <p className="text-muted-foreground">View unit details</p>
                </div>
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">Pay Rent</h3>
                    <p className="text-muted-foreground">Make a payment</p>
                </div>
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold">Maintenance</h3>
                    <p className="text-muted-foreground">Submit work orders</p>
                </div>
            </div>
        </div>
    )
}
