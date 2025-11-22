# Epic: Organization Management

## Overview
Manage property management companies (Organizations), their settings, and team members.

## User Flows
- **Create Organization**: User creates a new organization (onboarding).
- **Manage Team**: Admin invites members, assigns roles (PM, Leasing, Maintenance).
- **Settings**: Update organization details, branding, Stripe connection.

## Key Features
- Multi-tenancy support
- Role-Based Access Control (RBAC) within Org
- Team member invitation system

## Technical Implementation
- **Schema**: `Organization`, `UserOrganization`, `User`
- **API**: `/api/organizations`, `/api/organizations/[id]/members`
- **Components**: `OrgSettings`, `TeamList`, `InviteMemberModal`
