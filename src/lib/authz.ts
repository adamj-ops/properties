import { UserRole, OrgRole } from "@prisma/client";

export type Role = UserRole | OrgRole;

export const ROLES = {
    SUPER_ADMIN: "SUPER_ADMIN",
    ORG_USER: "ORG_USER",
    RESIDENT: "RESIDENT",
    OWNER: "OWNER",
    ADMIN: "ADMIN",
    PROPERTY_MANAGER: "PROPERTY_MANAGER",
    LEASING_AGENT: "LEASING_AGENT",
    MAINTENANCE: "MAINTENANCE",
    ACCOUNTING: "ACCOUNTING",
} as const;

export function hasRole(userRole: Role | null, requiredRole: Role): boolean {
    if (!userRole) return false;
    if (userRole === "SUPER_ADMIN") return true;
    if (userRole === "OWNER") return true; // Owner has full access to org

    return userRole === requiredRole;
}

export function canAccessOrg(userOrgId: string | null, targetOrgId: string): boolean {
    if (!userOrgId) return false;
    return userOrgId === targetOrgId;
}
