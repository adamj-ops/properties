# Epic: Resident Portal

## Overview
A dedicated portal for residents to pay rent, submit work orders, and view documents.

## User Flows
- **Dashboard**: View current balance, active work orders.
- **Make Payment**: Pay rent via Stripe (Card/ACH).
- **Request Maintenance**: Submit a new work order with photos.
- **Documents**: View lease agreement and notices.

## Key Features
- Mobile-friendly design
- Payment history
- Communication hub

## Technical Implementation
- **Schema**: `User` (Resident Role), `Resident`, `Payment`, `WorkOrder`
- **API**: `/api/portal/*`
- **Components**: `ResidentDashboard`, `PaymentForm`, `MaintenanceRequestForm`
