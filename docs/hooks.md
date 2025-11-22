# Custom Hooks Documentation

Production-ready React hooks adapted from the Lahome template and optimized for our Next.js + TypeScript + shadcn/ui stack.

## Table of Contents

- [useDocumentUpload](#usedocumentupload) - File uploads with S3 integration
- [usePropertyFilters](#usepropertyfilters) - URL-based property filtering
- [useDialog](#usedialog) - Dialog/modal state management
- [useLocalStorage](#uselocalstorage) - Persistent state with validation
- [useClipboard](#useclipboard) - Copy to clipboard with feedback
- [useViewport](#useviewport) - Responsive viewport detection
- [useToggle](#usetoggle) - Boolean state toggle

---

## useDocumentUpload

File upload hook with S3 presigned URLs, validation, progress tracking, and error handling.

### Usage

```typescript
import { useDocumentUpload } from '@/hooks'

function DocumentUploader() {
  const { uploading, progress, files, upload, removeFile } = useDocumentUpload({
    maxFiles: 5,
    maxFileSize: 10 * 1024 * 1024, // 10MB
    onUploadComplete: (docs) => {
      console.log('Uploaded:', docs)
    },
  })

  return (
    <div>
      {uploading && <Progress value={progress} />}
      <input type="file" onChange={(e) => upload(Array.from(e.target.files))} />
      {files.map((file) => (
        <div key={file.id}>
          {file.name} - <button onClick={() => removeFile(file.id)}>Remove</button>
        </div>
      ))}
    </div>
  )
}
```

### Options

```typescript
interface UseDocumentUploadOptions {
  maxFiles?: number // Default: 10
  maxFileSize?: number // bytes, Default: 10MB
  acceptedFileTypes?: string[] // MIME types, Default: PDF, images, docs
  onUploadStart?: (files: File[]) => void
  onProgress?: (progress: number) => void
  onUploadComplete?: (uploads: UploadedDocument[]) => void
  onError?: (error: UploadError) => void
}
```

### Returns

```typescript
{
  uploading: boolean // Upload in progress
  progress: number // 0-100
  files: UploadedDocument[] // Successfully uploaded files
  errors: UploadError[] // Upload errors
  upload: (files: File[]) => Promise<UploadedDocument[]> // Start upload
  removeFile: (id: string) => void // Remove from list
  clearFiles: () => void // Clear all files
  reset: () => void // Reset to initial state
}
```

### API Route Required

This hook requires `/api/documents/presigned-url` endpoint. See implementation plan for setup.

---

## usePropertyFilters

URL-synchronized property filtering with type safety.

### Usage

```typescript
import { usePropertyFilters } from '@/hooks'

function PropertyList() {
  const { filters, setFilter, clearFilters, hasActiveFilters } = usePropertyFilters()

  return (
    <div>
      <input
        value={filters.search || ''}
        onChange={(e) => setFilter('search', e.target.value)}
      />
      <input
        type="number"
        value={filters.minPrice || ''}
        onChange={(e) => setFilter('minPrice', Number(e.target.value))}
      />
      {hasActiveFilters && <button onClick={clearFilters}>Clear All</button>}
    </div>
  )
}
```

### Filter Schema

```typescript
interface PropertyFilters {
  search?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  propertyType?: string
  status?: string
  city?: string
  state?: string
  amenities?: string[]
}
```

### Returns

```typescript
{
  filters: PropertyFilters // Current filters from URL
  setFilter: (key, value) => void // Set single filter
  updateFilters: (filters) => void // Update multiple filters
  clearFilters: () => void // Remove all filters
  clearFilter: (key) => void // Remove specific filter
  hasActiveFilters: boolean // Are any filters active?
}
```

### URL Synchronization

Filters are automatically synced to URL query params, enabling:
- Shareable filtered URLs
- Browser back/forward navigation
- Bookmarkable search results

---

## useDialog

Dialog/modal state management for shadcn/ui Dialog component.

### Usage

```typescript
import { useDialog } from '@/hooks'
import { Dialog, DialogContent } from '@/components/ui/dialog'

function MyComponent() {
  const dialog = useDialog<{ propertyId: string }>({
    onOpen: (data) => console.log('Opening dialog for:', data?.propertyId),
    onClose: () => console.log('Dialog closed'),
  })

  return (
    <>
      <button onClick={() => dialog.open({ propertyId: '123' })}>
        View Property
      </button>

      <Dialog open={dialog.isOpen} onOpenChange={dialog.close}>
        <DialogContent>
          Property ID: {dialog.data?.propertyId}
        </DialogContent>
      </Dialog>
    </>
  )
}
```

### Options

```typescript
interface UseDialogOptions<T> {
  onOpen?: (data?: T) => void
  onClose?: () => void
  defaultOpen?: boolean
}
```

### Returns

```typescript
{
  isOpen: boolean // Dialog open state
  open: (data?: T) => void // Open dialog with optional data
  close: () => void // Close dialog
  toggle: () => void // Toggle open/close
  data: T | undefined // Data passed to open()
}
```

### Type Safety

Generic type parameter allows type-safe data passing:

```typescript
const dialog = useDialog<{ id: string; name: string }>()
dialog.open({ id: '1', name: 'Property' }) // ✅ Type safe
dialog.open({ id: '1' }) // ❌ TypeScript error
```

---

## useLocalStorage

Persistent state with Zod validation, SSR safety, and cross-tab synchronization.

### Usage

```typescript
import { useLocalStorage } from '@/hooks'
import { z } from 'zod'

const userPrefsSchema = z.object({
  theme: z.enum(['light', 'dark']),
  sidebarOpen: z.boolean(),
})

type UserPrefs = z.infer<typeof userPrefsSchema>

function Settings() {
  const [prefs, setPrefs, removePrefs] = useLocalStorage<UserPrefs>(
    'user-preferences',
    { theme: 'light', sidebarOpen: true },
    { schema: userPrefsSchema }
  )

  return (
    <div>
      <button onClick={() => setPrefs({ ...prefs, theme: 'dark' })}>
        Dark Mode
      </button>
      <button onClick={removePrefs}>Reset</button>
    </div>
  )
}
```

### Options

```typescript
interface UseLocalStorageOptions<T> {
  schema?: z.ZodSchema<T> // Zod validation schema
  serialize?: (value: T) => string // Custom serialization
  deserialize?: (value: string) => T // Custom deserialization
}
```

### Returns

```typescript
[
  value: T, // Current value
  setValue: (value: T | ((prev: T) => T)) => void, // Update value
  removeValue: () => void // Remove from storage
]
```

### Features

- ✅ SSR-safe (no server-side errors)
- ✅ Zod validation for data integrity
- ✅ Cross-tab synchronization via storage events
- ✅ Custom serialization support
- ✅ Functional updates like useState

---

## useClipboard

Copy text to clipboard with toast feedback and auto-reset.

### Usage

```typescript
import { useClipboard } from '@/hooks'
import { Button } from '@/components/ui/button'

function ShareLink({ url }: { url: string }) {
  const [copied, copy, reset] = useClipboard()

  return (
    <Button onClick={() => copy(url)}>
      {copied ? 'Copied!' : 'Copy Link'}
    </Button>
  )
}
```

### Returns

```typescript
[
  copiedText: string | null, // Last copied text
  copy: (text: string) => Promise<boolean>, // Copy to clipboard
  reset: () => void // Reset copied state
]
```

### Features

- ✅ Toast notification on copy success/failure
- ✅ Auto-reset after 2 seconds
- ✅ Graceful fallback if clipboard not supported
- ✅ Returns success boolean for custom handling

---

## useViewport

Responsive viewport size detection.

### Usage

```typescript
import { useViewport } from '@/hooks'

function ResponsiveComponent() {
  const { width, height } = useViewport()

  return (
    <div>
      {width < 768 ? (
        <MobileView />
      ) : width < 1024 ? (
        <TabletView />
      ) : (
        <DesktopView />
      )}
    </div>
  )
}
```

### Returns

```typescript
{
  width: number // Window width in pixels
  height: number // Window height in pixels
}
```

### Features

- ✅ SSR-safe (returns 0 on server)
- ✅ Automatic cleanup of event listeners
- ✅ Debounced for performance (via React batching)

### Tailwind Alternative

For most responsive needs, use Tailwind's responsive classes:

```tsx
<div className="block md:hidden">Mobile only</div>
<div className="hidden md:block">Desktop only</div>
```

Use `useViewport` for:
- Dynamic calculations based on size
- Chart sizing
- Custom breakpoints not in Tailwind

---

## useToggle

Simple boolean state toggle with multiple control methods.

### Usage

```typescript
import { useToggle } from '@/hooks'

function CollapsibleSection() {
  const { isTrue, toggle, setTrue, setFalse } = useToggle(false)

  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue}>Show</button>
      <button onClick={setFalse}>Hide</button>
      {isTrue && <div>Content</div>}
    </div>
  )
}
```

### Returns

```typescript
{
  isTrue: boolean // Current state
  toggle: () => void // Toggle true <-> false
  setTrue: () => void // Set to true
  setFalse: () => void // Set to false
}
```

### Why Use This?

Cleaner than `useState` for boolean toggles:

```typescript
// Before
const [isOpen, setIsOpen] = useState(false)
<button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
<button onClick={() => setIsOpen(true)}>Open</button>

// After
const { isTrue: isOpen, toggle, setTrue } = useToggle(false)
<button onClick={toggle}>Toggle</button>
<button onClick={setTrue}>Open</button>
```

---

## Import Pattern

All hooks exported from barrel file:

```typescript
// Import individual hooks
import { useDocumentUpload, usePropertyFilters } from '@/hooks'

// Import types
import type { PropertyFilters, UploadError } from '@/hooks'

// Import everything
import * as hooks from '@/hooks'
const filters = hooks.usePropertyFilters()
```

---

## Best Practices

### 1. Type Safety

Always use TypeScript types for hook options and return values:

```typescript
const dialog = useDialog<{ id: string }>() // ✅ Type-safe data
const dialog = useDialog() // ⚠️ data is unknown
```

### 2. Error Handling

Handle errors gracefully, especially for async hooks:

```typescript
const { upload, errors } = useDocumentUpload({
  onError: (error) => {
    // Custom error handling
    logToSentry(error)
  },
})
```

### 3. Cleanup

Hooks handle cleanup automatically, but be mindful of:
- File URLs created with `URL.createObjectURL()` (not in our hooks)
- Subscriptions or listeners you add on top

### 4. SSR Considerations

Hooks with SSR safety (`useLocalStorage`, `useViewport`) return safe defaults on server. Always check for `typeof window !== 'undefined'` if adding window-dependent logic.

---

## Testing

All hooks are testable with `@testing-library/react-hooks`:

```typescript
import { renderHook, act } from '@testing-library/react'
import { useToggle } from '@/hooks'

it('toggles state', () => {
  const { result } = renderHook(() => useToggle(false))
  
  expect(result.current.isTrue).toBe(false)
  
  act(() => {
    result.current.toggle()
  })
  
  expect(result.current.isTrue).toBe(true)
})
```

---

## Migration Notes

### From Template

These hooks were adapted from the Lahome template with these key changes:

1. **Bootstrap → shadcn/ui**: Toast notifications use shadcn/ui
2. **Zod Integration**: Added schema validation for `useLocalStorage`
3. **S3 Integration**: `useDocumentUpload` uses presigned URLs
4. **Type Safety**: All hooks fully typed with exported interfaces
5. **SSR Safety**: Client-only hooks marked with `'use client'`
6. **Modern Patterns**: Updated to latest React best practices

### Breaking Changes from Template

- `useModal` → `useDialog` (different API for shadcn/ui)
- `useFileUploader` → `useDocumentUpload` (different upload strategy)
- `useQueryParams` → `usePropertyFilters` (domain-specific)
- `useViewPort` → `useViewport` (returns object, SSR-safe)

---

## Next Steps

1. ✅ Hooks created and documented
2. ⏳ Create API route for `useDocumentUpload` 
3. ⏳ Build example components using hooks
4. ⏳ Add unit tests for each hook
5. ⏳ Integrate into existing features

---

## Support

For issues or questions about these hooks:
1. Check this documentation
2. Review implementation plan
3. See template extraction notes in `docs/template-notes/`
