"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Building2,
    Users,
    FileText,
    Wrench,
    CreditCard,
    Settings,
    LogOut
} from "lucide-react"
import { Button } from "@/components/ui/button"

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Building2, label: "Properties", href: "/properties" },
    { icon: Users, label: "Residents", href: "/residents" },
    { icon: FileText, label: "Leases", href: "/leases" },
    { icon: Wrench, label: "Maintenance", href: "/maintenance" },
    { icon: CreditCard, label: "Payments", href: "/payments" },
    { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col border-r bg-card px-3 py-4">
            <div className="mb-8 flex items-center px-2">
                <Building2 className="mr-2 h-6 w-6 text-primary" />
                <span className="text-lg font-bold">PropManager</span>
            </div>

            <div className="flex-1 space-y-1">
                {sidebarItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                            pathname.startsWith(item.href)
                                ? "bg-accent text-accent-foreground"
                                : "text-muted-foreground"
                        )}
                    >
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.label}
                    </Link>
                ))}
            </div>

            <div className="mt-auto">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                </Button>
            </div>
        </div>
    )
}
