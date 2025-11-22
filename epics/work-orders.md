# Epic: Work Orders (Maintenance)

## Overview
Track and resolve maintenance issues reported by residents or staff.

## User Flows
- **Create Ticket**: Resident or Staff reports an issue.
- **Assign Ticket**: PM assigns to internal staff or external vendor.
- **Update Status**: Track progress (Open -> In Progress -> Done).
- **Close Ticket**: Verify completion and add notes/cost.

## Key Features
- Priority levels (Low, Medium, High, Emergency)
- Photo attachments
- Internal notes vs Resident updates

## Technical Implementation
- **Schema**: `WorkOrder`, `User` (AssignedTo), `Property`, `Unit`
- **API**: `/api/work-orders`
- **Components**: `KanbanBoard`, `WorkOrderDetails`, `CommentSection`
