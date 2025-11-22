# Agent Notes - Property Management System

## Project Overview

This is a comprehensive property management system built with Next.js 16, TypeScript, Prisma, and Better-Auth. The system supports multi-tenant organizations with role-based access control for property managers, leasing agents, maintenance staff, and residents.

## Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM 6.19.0
- **Authentication**: Better-Auth 1.3.34
- **UI**: shadcn/ui (Tailwind CSS v4)
- **Forms**: TanStack React Form + React Hook Form
- **Tables**: TanStack React Table
- **Icons**: Lucide React

## Project Structure

```
the-property-manager/
├── .cursor/                    # Agent documentation
│   ├── notes/                  # Session notes and checklists
│   ├── rules/                  # Agent behavior rules
│   ├── tools/                  # Agent tools
│   └── docs/                   # Technical documentation
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication pages (login, register)
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   │   ├── dashboard/     # Main dashboard
│   │   │   │   └── properties/# Property management
│   │   │   └── layout.tsx     # Dashboard layout with sidebar
│   │   └── api/auth/          # Better-Auth API routes
│   ├── components/
│   │   ├── ui/                # shadcn/ui components (40+)
│   │   ├── auth/              # Auth forms and user button
│   │   ├── layout/            # Sidebar, header
│   │   └── properties/        # Property-specific components
│   ├── actions/               # Server actions
│   │   └── property.ts        # Property CRUD operations
│   ├── lib/
│   │   ├── auth.ts            # Better-Auth server config
│   │   ├── auth-client.ts     # Auth client helpers
│   │   ├── db.ts              # Prisma client singleton
│   │   └── utils.ts           # Utility functions
│   ├── types/
│   │   └── property.ts        # Property types and Zod schemas
│   └── hooks/                 # Custom React hooks
├── prisma/
│   └── schema.prisma          # Database schema (14 models)
├── epics/                     # Feature documentation
└── docs/                      # Component and hook documentation
```

## Database Schema Overview

### Core Models (14 total):

1. **User** - System users with role-based access
2. **Session** - User sessions (Better-Auth)
3. **Account** - OAuth accounts (Better-Auth)
4. **Verification** - Email verification tokens
5. **Organization** - Multi-tenant organizations
6. **UserOrganization** - User-org membership with roles
7. **Invitation** - Organization invitations
8. **Property** - Buildings/complexes
9. **Unit** - Individual rental units
10. **Lease** - Rental agreements
11. **Resident** - Tenants/residents
12. **LeaseResident** - Lease-resident junction table
13. **WorkOrder** - Maintenance requests
14. **Payment** - Rent and fee payments
15. **Document** - File attachments

### User Roles:
- **SUPER_ADMIN**: Platform administrators
- **ORG_USER**: Organization users (default)
- **RESIDENT**: Tenant portal access

### Organization Roles:
- **OWNER**: Organization owner
- **ADMIN**: Full admin access
- **PROPERTY_MANAGER**: Property management
- **LEASING_AGENT**: Leasing operations
- **MAINTENANCE**: Work order management
- **ACCOUNTING**: Financial operations

## Authentication Flow

1. Better-Auth handles all auth operations
2. Email/password authentication enabled
3. Session-based auth with cookies
4. Protected routes check session in middleware
5. Role-based authorization in `src/lib/authz.ts`

## Implementation Status

### ✅ Completed:
- Database schema design
- Authentication system (login, register, forgot password)
- Property CRUD operations
- Property list page with filtering
- Property form (create/edit)
- Dashboard layouts
- 40+ shadcn/ui components installed

### 🚧 In Progress:
- Environment setup
- Database migrations
- Development server configuration

### ⏳ Pending:
- Lease management
- Work orders
- Payment tracking
- Document management
- Resident portal
- Analytics dashboard

## Development Approach

1. **Server-First**: Use Next.js Server Actions for data mutations
2. **Type Safety**: Zod schemas for validation, Prisma for database types
3. **Component Library**: shadcn/ui for consistent UI
4. **Multi-Tenancy**: Organization-based data isolation
5. **Role-Based Access**: Granular permissions per organization role

## Key Patterns

### Server Actions Pattern:
```typescript
'use server'
export async function createProperty(data: CreatePropertySchema, orgId: string) {
  // Validate, create, revalidate
}
```

### Protected Routes:
- All dashboard routes require authentication
- Organization context required for data access
- Role-based UI rendering

### Form Handling:
- Zod schemas for validation
- React Hook Form for client-side forms
- Server Actions for submission

## Environment Variables

Required in `.env`:
- `DATABASE_URL` - PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Auth secret (32+ chars)
- `BETTER_AUTH_URL` - Auth callback URL
- `NEXT_PUBLIC_APP_URL` - Public app URL

## Important Notes

- **Multi-Tenancy**: All data scoped to organizationId
- **Soft Deletes**: Models have deletedAt timestamps
- **File Uploads**: Not yet implemented (planned: S3/R2)
- **Testing**: Framework not yet established
- **Deployment**: Not yet configured

## Next Session Priorities

1. Complete environment setup
2. Generate Prisma client
3. Push database schema
4. Create seed data
5. Test authentication flow
6. Begin lease management epic

## Useful Commands

```bash
# Development
npm run dev

# Database
npx prisma generate
npx prisma db push
npx prisma studio

# Build
npm run build
npm start
```

## Documentation References

- Epic documentation: `/epics/*.md`
- Component needs: `/docs/components-needed-phase2.md`
- Hooks documentation: `/docs/hooks.md`
- Project checklist: `.cursor/notes/project_checklist.md`

