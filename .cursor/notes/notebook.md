# Project Notebook - Property Management System

## Session History

### Session 1: Initial Setup (November 22, 2025)

**Environment Setup Phase**
- Created `.cursor` folder structure per agent rules
- Documented project architecture and current state
- Identified complete database schema with 14 models
- Confirmed Better-Auth integration for authentication
- Verified 40+ shadcn/ui components installed

**Key Findings:**
- Project uses Next.js 16 with App Router (latest features)
- React 19.2.0 with React Compiler enabled
- Tailwind CSS v4 (latest major version)
- Comprehensive Prisma schema ready for migration
- Property CRUD operations already implemented

**Decisions Made:**
- Use Server Actions pattern for all data mutations
- Implement multi-tenancy through organizationId scoping
- Use Zod schemas for validation throughout
- Keep individual files under 500 lines (per user rules)

## Technical Discoveries

### Better-Auth Setup
- Uses Prisma adapter for session storage
- Email/password authentication enabled
- Social providers commented out but ready to enable
- Client-side helpers exported from `auth-client.ts`

### Prisma Schema Highlights
- **Enums**: 7 custom enums (UserRole, OrgRole, UnitStatus, LeaseStatus, etc.)
- **Relations**: Complex many-to-many relationships (leases-residents)
- **Indexes**: Performance indexes on organizationId, filters
- **Constraints**: Unique constraints on email, slug, tokens
- **Defaults**: Sensible defaults (currency: USD, status: Active)

### Component Organization
- UI components in `src/components/ui/` (shadcn)
- Feature components in `src/components/[feature]/`
- Layout components in `src/components/layout/`
- Auth components in `src/components/auth/`

### Routing Strategy
- `(auth)` group for public auth pages
- `(dashboard)` group for protected pages
- Nested routes for feature areas (properties, leases, etc.)
- Parallel routes ready for future implementation

## Questions & Answers

**Q: Why Better-Auth instead of NextAuth?**
A: Better-Auth is more modern, TypeScript-first, and works better with App Router and Server Actions.

**Q: Why separate Property and Unit models?**
A: Properties are buildings/complexes, Units are individual rental units within them. This allows for portfolio management of multi-unit properties.

**Q: How is multi-tenancy handled?**
A: Every data model has an organizationId field. Users belong to organizations through UserOrganization junction table.

**Q: What's the lease workflow?**
A: DRAFT → PENDING → ACTIVE → (NOTICE) → EXPIRED/TERMINATED

## Useful Patterns

### Server Action Pattern
```typescript
'use server'
import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function createResource(data: Schema) {
  try {
    const resource = await prisma.resource.create({ data })
    revalidatePath('/path')
    return { success: true, data: resource }
  } catch (error) {
    return { success: false, error: 'Message' }
  }
}
```

### Protected Server Component
```typescript
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  
  if (!session?.user) redirect('/login')
  // ... render protected content
}
```

### Form with Server Action
```typescript
'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createResource } from '@/actions/resource'

export function ResourceForm() {
  const form = useForm({
    resolver: zodResolver(schema)
  })
  
  async function onSubmit(data) {
    const result = await createResource(data)
    if (result.success) {
      // Success handling
    }
  }
}
```

## Known Issues & Workarounds

### Issue: Prisma Generate Hangs Indefinitely
**Problem**: Running `npx prisma generate` would hang and never complete.

**Root Cause**: The `prisma.config.ts` file was interfering with the normal Prisma workflow. It was trying to load environment variables through `dotenv/config` import, causing TypeScript compilation issues that made the command hang.

**Solution**: Remove or rename `prisma.config.ts` file. The standard `.env` file is sufficient for environment variable loading. After removing the config file, `prisma generate` completes in ~76ms.

**Files affected**:
- Renamed: `prisma.config.ts` → `prisma.config.ts.backup`

**Note**: This is a common issue when mixing Prisma's experimental config file feature with standard .env files. For this project, we're using the standard .env approach.

## Performance Considerations

- Database indexes on frequently queried fields
- Server Components by default (minimize client JS)
- Prisma connection pooling configured
- Image optimization with Next.js Image component

## Security Notes

- All user input validated with Zod schemas
- SQL injection prevented by Prisma
- CSRF protection via Better-Auth
- Session cookies are httpOnly
- Environment variables for secrets
- Multi-tenancy data isolation enforced

## Future Enhancements

### Planned Features:
1. File upload to S3/R2 for documents and property images
2. Stripe integration for payment processing
3. Email notifications (SendGrid/Resend)
4. SMS notifications (Twilio)
5. Calendar integration for maintenance scheduling
6. Reporting and analytics dashboard
7. Mobile app (React Native/Expo)
8. Public-facing property listings

### Technical Debt:
- Testing framework not yet implemented
- Error boundaries not configured
- Logging/monitoring not set up
- Rate limiting not implemented
- API documentation not created

## Resources & Links

- Next.js 16 Docs: https://nextjs.org/docs
- Better-Auth: https://better-auth.com
- Prisma: https://prisma.io/docs
- shadcn/ui: https://ui.shadcn.com
- TanStack Table: https://tanstack.com/table
- Tailwind CSS: https://tailwindcss.com

## Helpful Commands

```bash
# Generate Prisma types
npx prisma generate

# View database in browser
npx prisma studio

# Format schema file
npx prisma format

# Reset database (dev only)
npx prisma migrate reset

# Create migration
npx prisma migrate dev --name migration_name
```

## Code Quality Guidelines

Per user rules:
- Files under 500 lines
- Functions under 40 lines
- Single Responsibility Principle
- Descriptive variable names
- Comment complex logic
- Test each feature immediately
- Update documentation continuously

