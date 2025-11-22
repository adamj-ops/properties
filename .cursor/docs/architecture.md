# System Architecture - Property Management System

## Overview

This is a multi-tenant property management system built with modern web technologies. The application uses Next.js 16 App Router for the frontend and backend, PostgreSQL for data persistence, and Better-Auth for authentication.

## Technology Stack

### Core Framework
- **Next.js 16.0.3** - React framework with App Router
- **React 19.2.0** - UI library with React Compiler enabled
- **TypeScript 5.x** - Type safety

### Database & ORM
- **PostgreSQL** - Hosted on Neon (production-ready)
- **Prisma 6.19.0** - Type-safe database client and migrations

### Authentication
- **Better-Auth 1.3.34** - Modern auth library with Prisma adapter
- Session-based authentication with httpOnly cookies
- Email/password authentication (social providers ready to enable)

### UI & Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - 40+ pre-built, accessible components
- **Lucide React** - Icon library
- **Radix UI** - Unstyled, accessible component primitives

### Forms & Tables
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation integration
- **TanStack React Form** - Advanced form features
- **TanStack React Table** - Headless table component
- **Zod** - Schema validation

### Other Libraries
- **bcryptjs** - Password hashing
- **date-fns** - Date manipulation
- **clsx** / **tailwind-merge** - className utilities
- **Recharts** - Charts and visualizations

## Architecture Patterns

### 1. App Router Structure

```
src/app/
├── (auth)/                 # Public authentication routes
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── forgot-password/   # Password reset request
│   └── reset-password/    # Password reset confirmation
├── (dashboard)/           # Protected dashboard routes
│   ├── layout.tsx         # Dashboard shell with sidebar
│   ├── dashboard/         # Main dashboard
│   │   └── properties/    # Property management
│   ├── admin/             # Admin-only pages
│   └── portal/            # Resident portal
├── api/
│   └── auth/[...all]/     # Better-Auth API routes
├── layout.tsx             # Root layout
├── page.tsx               # Landing page
└── globals.css            # Global styles
```

### 2. Server Actions Pattern

All data mutations use Next.js Server Actions for type-safe, server-side operations:

```typescript
'use server'
import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function createResource(data: Schema, orgId: string) {
  try {
    const resource = await prisma.resource.create({
      data: { ...data, organizationId: orgId }
    })
    revalidatePath('/dashboard/resources')
    return { success: true, data: resource }
  } catch (error) {
    console.error('Failed to create resource:', error)
    return { success: false, error: 'Failed to create resource' }
  }
}
```

**Benefits:**
- No API routes needed for CRUD operations
- Automatic code splitting
- Type-safe by default
- Built-in CSRF protection
- Progressive enhancement ready

### 3. Component Organization

```
src/components/
├── ui/                    # shadcn/ui base components
│   ├── button.tsx
│   ├── card.tsx
│   ├── form.tsx
│   └── ...
├── auth/                  # Authentication components
│   ├── login-form.tsx
│   ├── register-form.tsx
│   └── user-button.tsx
├── layout/                # Layout components
│   └── sidebar.tsx
└── properties/            # Feature-specific components
    ├── property-form.tsx
    ├── property-filters.tsx
    └── property-gallery.tsx
```

**Guidelines:**
- **ui/**: Generic, reusable components (no business logic)
- **Feature folders**: Domain-specific components
- **layout/**: Shell components (sidebar, header, footer)
- Keep components under 200 lines (extract sub-components)

### 4. Data Flow

```
User Interaction
    ↓
Client Component (form)
    ↓
Server Action (validation)
    ↓
Prisma Client (database)
    ↓
Response + Revalidation
    ↓
UI Update
```

### 5. Authentication Flow

```
1. User submits login form
2. Better-Auth validates credentials
3. Session created and stored in database
4. httpOnly cookie set
5. Redirect to dashboard
6. Middleware checks session on protected routes
7. getSession() in Server Components for user data
```

### 6. Multi-Tenancy

**Approach**: Organization-scoped data

All data models include `organizationId`:
```prisma
model Property {
  id             String       @id @default(cuid())
  organizationId String       @map("organization_id")
  organization   Organization @relation(...)
  // ... other fields
}
```

**Data Isolation:**
- Every query filters by organizationId
- Users belong to organizations via UserOrganization
- Organization-level role-based access control

### 7. Role-Based Access Control (RBAC)

**User Roles** (system-level):
- `SUPER_ADMIN` - Platform administrators
- `ORG_USER` - Regular organization users
- `RESIDENT` - Tenant portal access

**Organization Roles** (organization-level):
- `OWNER` - Full control
- `ADMIN` - Administrative access
- `PROPERTY_MANAGER` - Property operations
- `LEASING_AGENT` - Leasing operations
- `MAINTENANCE` - Work order management
- `ACCOUNTING` - Financial operations

**Implementation:**
```typescript
// src/lib/authz.ts
export async function requireOrgRole(
  userId: string,
  orgId: string,
  allowedRoles: OrgRole[]
) {
  const membership = await prisma.userOrganization.findFirst({
    where: { userId, organizationId: orgId }
  })
  if (!membership || !allowedRoles.includes(membership.role)) {
    throw new Error('Unauthorized')
  }
  return membership
}
```

## Database Schema

### Core Entities

**Organization Hierarchy:**
```
Organization (1) → Properties (N) → Units (N) → Leases (N)
```

**User Management:**
```
User ←→ UserOrganization (junction) ←→ Organization
User ← Session (1:N)
User ← Account (1:N) for OAuth
```

**Lease Management:**
```
Lease ←→ LeaseResident (junction) ←→ Resident
Lease → Unit (N:1)
Lease → Payments (1:N)
```

**Work Orders:**
```
WorkOrder → Property (optional)
WorkOrder → Unit (optional)
WorkOrder → Lease (optional)
WorkOrder → User (assignee)
```

### Key Design Decisions

1. **Soft Deletes**: Most models have `deletedAt` timestamp
2. **Audit Timestamps**: All models have `createdAt` and `updatedAt`
3. **Enums**: Status enums for type safety
4. **Indexes**: Performance indexes on foreign keys and filters
5. **Cascading Deletes**: Proper cleanup on parent deletion

## File Structure Best Practices

### Server Actions (`src/actions/`)
- One file per resource (e.g., `property.ts`, `lease.ts`)
- Export CRUD functions
- Include validation with Zod
- Return consistent response shape: `{ success, data?, error? }`

### Types (`src/types/`)
- One file per domain (e.g., `property.ts`)
- Export Zod schemas for validation
- Export TypeScript types derived from schemas
- Keep database types (Prisma) separate from API types

### Hooks (`src/hooks/`)
- Custom React hooks for shared logic
- Use `use-` prefix (e.g., `use-property-filters.ts`)
- Keep hooks focused and composable

### Lib (`src/lib/`)
- Utility functions and shared configuration
- `db.ts` - Prisma client singleton
- `auth.ts` - Auth configuration
- `utils.ts` - Helper functions

## Development Workflow

### 1. Creating a New Feature

1. **Design Database Schema** (if needed)
   ```bash
   # Edit prisma/schema.prisma
   npx prisma db push
   npx prisma generate
   ```

2. **Create Server Actions**
   ```typescript
   // src/actions/resource.ts
   'use server'
   export async function getResources() { }
   export async function createResource() { }
   ```

3. **Create Types & Validation**
   ```typescript
   // src/types/resource.ts
   import { z } from 'zod'
   export const createResourceSchema = z.object({ })
   ```

4. **Build UI Components**
   ```typescript
   // src/components/resource/resource-form.tsx
   'use client'
   ```

5. **Create Pages**
   ```typescript
   // src/app/(dashboard)/dashboard/resources/page.tsx
   ```

### 2. Adding a Database Model

1. Add model to `prisma/schema.prisma`
2. Include `organizationId` for multi-tenancy
3. Add relevant indexes
4. Run `npx prisma db push`
5. Create corresponding TypeScript types
6. Build server actions for CRUD

### 3. Adding Authentication Check

**Middleware** (for route protection):
```typescript
// middleware.ts
export async function middleware(request: NextRequest) {
  const session = await getSession()
  if (!session) return redirect('/login')
}
```

**Server Component**:
```typescript
export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  if (!session?.user) redirect('/login')
}
```

## Performance Considerations

### 1. Server Components by Default
- Minimize client-side JavaScript
- Use `'use client'` only when necessary
- Keep interactive boundaries small

### 2. Database Query Optimization
- Use `select` to fetch only needed fields
- Implement pagination for lists
- Add indexes on frequently queried fields
- Use Prisma's connection pooling

### 3. Caching Strategy
- Next.js automatic caching for Server Components
- `revalidatePath()` for manual cache invalidation
- Consider Redis for session store (future)

### 4. Code Splitting
- Automatic code splitting per page
- Dynamic imports for heavy components
- Lazy load modals and dialogs

## Security

### 1. Authentication
- Passwords hashed with bcryptjs
- Sessions stored in database
- httpOnly, secure cookies
- CSRF protection via Better-Auth

### 2. Authorization
- Check organizationId on all queries
- Role-based access checks
- Middleware for route protection

### 3. Input Validation
- Zod schemas for all inputs
- Server-side validation always
- Sanitize user inputs

### 4. Database Security
- Prisma prevents SQL injection
- Environment variables for secrets
- SSL connection to database

## Deployment

### Environment Variables (Production)
```
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=... (32+ chars)
BETTER_AUTH_URL=https://yourdomain.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Build Process
```bash
npm run build
npm start
```

### Hosting Recommendations
- **Vercel** - Optimal for Next.js (recommended)
- **Railway** - Alternative with PostgreSQL
- **Fly.io** - Docker-based deployment
- **AWS/GCP** - Enterprise solutions

## Future Enhancements

### Planned Features
1. **File Uploads**: S3/R2 integration for documents and images
2. **Payment Processing**: Stripe integration for rent collection
3. **Notifications**: Email (SendGrid/Resend) and SMS (Twilio)
4. **Analytics**: Advanced reporting dashboard
5. **Mobile App**: React Native/Expo
6. **Public Listings**: SEO-optimized property listings

### Technical Debt
- [ ] Implement comprehensive testing (Vitest/Jest)
- [ ] Add error boundaries
- [ ] Set up logging/monitoring (Sentry)
- [ ] Implement rate limiting
- [ ] Add API documentation
- [ ] Create component storybook

## Troubleshooting

### Common Issues

**Prisma Generate Hangs:**
- Remove `prisma.config.ts` file
- Use standard `.env` file instead

**Database Connection Failed:**
- Check `DATABASE_URL` format
- Verify database is accessible
- Check SSL requirements

**Session Not Persisting:**
- Verify `BETTER_AUTH_SECRET` is set
- Check cookie settings
- Ensure HTTPS in production

**Type Errors:**
- Run `npx prisma generate`
- Restart TypeScript server
- Check tsconfig.json paths

## References

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://prisma.io/docs)
- [Better-Auth](https://better-auth.com)
- [shadcn/ui](https://ui.shadcn.com)
- [TanStack Table](https://tanstack.com/table)

---

**Last Updated**: November 22, 2025
**Version**: 1.0

