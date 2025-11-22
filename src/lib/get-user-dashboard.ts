import { UserRole } from "@prisma/client"

export function getUserDashboard(role: UserRole | null | undefined): string {
    if (!role) return "/dashboard"

    switch (role) {
        case "SUPER_ADMIN":
            return "/admin"
        case "RESIDENT":
            return "/portal"
        case "ORG_USER":
        default:
            return "/dashboard"
    }
}
