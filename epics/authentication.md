# Epic: Authentication

## Overview
Secure access to the platform for different user roles (Super Admin, Organization Users, Residents).

## User Flows
- **Sign Up**: User registers with email/password or OAuth.
- **Sign In**: User logs in and is redirected to the appropriate dashboard based on role.
- **Forgot Password**: User requests password reset link.
- **Invitation**: User accepts invitation to join an organization or access resident portal.

## Key Features
- Multi-role support (Admin, PM, Resident)
- NextAuth.js integration
- Protected routes
- Session management

## Technical Implementation
- **Schema**: `User`, `Session`, `Account`, `Verification`
- **Library**: `better-auth`
- **API**: `/api/auth/[...all]`
- **Components**: `LoginForm`, `RegisterForm`, `ForgotPasswordForm`
- **Client**: `src/lib/auth-client.ts`
