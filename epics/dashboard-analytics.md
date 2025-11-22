# Epic: Dashboard & Analytics

## Overview
High-level overview of organization performance and key metrics.

## User Flows
- **Admin Dashboard**: View occupancy rates, revenue, open work orders.
- **PM Dashboard**: View assigned properties, tasks, and alerts.
- **Reports**: Generate and export CSV/PDF reports.

## Key Features
- Real-time data visualization (Charts/Graphs)
- Customizable widgets
- KPI tracking

## Technical Implementation
- **Schema**: Aggregations on `Lease`, `Payment`, `WorkOrder`, `Unit`
- **API**: `/api/analytics/*`
- **Components**: `OccupancyChart`, `RevenueGraph`, `ActivityFeed`
