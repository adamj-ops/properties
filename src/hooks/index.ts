// Custom hooks library
// Adapted from Lahome template

// Priority hooks - adapted for our stack
export { useDocumentUpload } from './use-document-upload'
export { usePropertyFilters } from './use-property-filters'
export { useDialog } from './use-dialog'
export { useLocalStorage } from './use-local-storage'

// Utility hooks
export { useClipboard } from './use-clipboard'
export { useViewport } from './use-viewport'

// Re-export useToggle from extracted (clean implementation)
export { default as useToggle } from './use-toggle'

// Type exports
export type { UseDocumentUploadOptions, UploadedDocument, UploadError } from './use-document-upload'

export type { UseDialogOptions } from './use-dialog'
export type { UseLocalStorageOptions } from './use-local-storage'
