# Epic: Documents

## Overview
Centralized document management for leases, notices, and property files.

## User Flows
- **Upload Document**: Drag-and-drop upload for PDFs/Images.
- **Generate Lease**: Create lease PDF from template with dynamic data.
- **Share Document**: Send document to resident for review/signature.
- **Archive**: Store historical documents.

## Key Features
- S3 (or compatible) storage
- PDF generation
- Secure access links

## Technical Implementation
- **Schema**: `Document`, `Lease`, `Property`, `User`
- **API**: `/api/documents`, `/api/documents/upload`
- **Components**: `DocumentBrowser`, `UploadWidget`, `PDFViewer`
