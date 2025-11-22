# Epic: Property Management

## Overview
Core functionality to manage properties and units.

## User Flows
- **Add Property**: User adds a new property (Building/Complex).
- **Add Units**: User adds units to a property (bulk or single).
- **Edit Property/Unit**: Update details, photos, amenities.
- **View Property**: Dashboard view of property performance/status.

## Key Features
- Property hierarchy (Org -> Property -> Unit)
- Photo upload (S3/Blob)
- Unit status tracking (Vacant, Occupied, Maintenance)

## Technical Implementation
- **Schema**: `Property`, `Unit`, `Document`
- **API**: `/api/properties`, `/api/properties/[id]/units`
- **Components**: `PropertyForm`, `UnitList`, `PropertyCard`
