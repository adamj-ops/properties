# Epic: Lease Management

## Overview
Manage the lifecycle of leases, from drafting to termination.

## User Flows
- **Create Lease**: Select unit, resident, dates, rent amount.
- **Sign Lease**: Digital signature (integration) or manual upload.
- **Renew Lease**: Create new lease term for existing resident.
- **Terminate/Move-out**: End lease, process deposit refund.

## Key Features
- Lease status tracking (Draft, Active, Expired)
- Document generation (PDF)
- Resident association

## Technical Implementation
- **Schema**: `Lease`, `LeaseResident`, `Resident`, `Unit`
- **API**: `/api/leases`, `/api/leases/[id]/documents`
- **Components**: `LeaseBuilder`, `LeaseDetails`, `SignaturePad`
