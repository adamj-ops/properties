# Epic: Payments & Billing

## Overview
Handle all financial transactions, including rent collection, deposits, and fees.

## User Flows
- **Collect Rent**: Automated monthly charges.
- **Record Payment**: Manual entry for cash/check payments.
- **Late Fees**: Auto-apply late fees based on lease rules.
- **Financial Reports**: View income statements and rent rolls.

## Key Features
- Stripe Connect integration
- Automated invoicing
- Payment reconciliation

## Technical Implementation
- **Schema**: `Payment`, `Lease`, `Organization`
- **API**: `/api/payments`, `/api/webhooks/stripe`
- **Components**: `PaymentHistory`, `TransactionTable`, `FinancialSummary`
