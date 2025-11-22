# Hooks Analysis & Adaptation Plan

## Extracted Hooks Summary

All 10 hooks successfully extracted from template to `src/hooks/extracted/`:

### ✅ Priority Hooks (Adapt First)

#### 1. **useFileUploader** → `useDocumentUpload`
- **Size:** 50 lines, 1.5KB
- **Dependencies:** None (pure React)
- **Purpose:** File upload with preview and file formatting
- **Adaptation needs:**
  - Add S3 upload integration
  - Replace with shadcn/ui toast for notifications
  - Add progress tracking
  - Add file type validation
  - TypeScript improvements
  - Integration with Documents API
- **Priority:** 🔴 Highest (needed for Documents epic)

#### 2. **useQueryParams** → `usePropertyFilters`
- **Size:** 11 lines, 217 bytes
- **Dependencies:** Next.js `useSearchParams`
- **Purpose:** Simple query param extraction
- **Adaptation needs:**
  - Add type-safe filter schema
  - Add URL update functionality
  - Add debouncing for search
  - Integrate with property filter types
- **Priority:** 🔴 High (needed for property search)

#### 3. **useModal** → `useDialog`
- **Size:** 45 lines, 969 bytes
- **Dependencies:** `useToggle` hook
- **Purpose:** Modal state management with size/class options
- **Adaptation needs:**
  - Simplify for shadcn/ui Dialog component
  - Remove Bootstrap-specific size/class
  - Add data prop support
  - Add callbacks for open/close
- **Priority:** 🔴 High (needed throughout app)

#### 4. **useLocalStorage**
- **Size:** 48 lines, 1.3KB
- **Dependencies:** None (pure React)
- **Purpose:** Persistent state with storage events
- **Adaptation needs:**
  - Add Zod validation
  - Add SSR safety checks
  - Add encryption option for sensitive data
  - Better error handling
- **Priority:** 🟡 Medium (nice to have)

### 🟢 Secondary Hooks (Use As-Is or Adapt Later)

#### 5. **useToggle**
- **Size:** 15 lines, 417 bytes
- **Dependencies:** None
- **Purpose:** Boolean state toggle
- **Adaptation:** ✅ Ready to use as-is, very clean implementation
- **Priority:** 🟢 Low (already perfect)

#### 6. **useClipboard**
- **Size:** 29 lines, 672 bytes
- **Dependencies:** None
- **Purpose:** Copy to clipboard
- **Adaptation needs:**
  - Add shadcn/ui toast notification
  - Add auto-reset copied state
- **Priority:** 🟢 Low (minor changes)

#### 7. **useViewPort**
- **Size:** Not yet viewed
- **Purpose:** Responsive viewport detection
- **Priority:** 🟢 Low (useful for responsive features)

#### 8. **useRangeSlider**
- **Size:** Not yet viewed
- **Purpose:** Range slider state
- **Note:** shadcn/ui has Slider component, may not need
- **Priority:** 🔵 Skip (use shadcn/ui Slider instead)

### ❌ Skip These Hooks

#### 9. **useFetchData**
- **Reason:** Already using React Query
- **Priority:** ❌ Skip

#### 10. **useCountdown**
- **Reason:** Build when needed for booking system
- **Priority:** ❌ Skip for now

---

## Adaptation Status

| Hook | Original | Adapted Name | Status | Priority |
|------|----------|--------------|--------|----------|
| useFileUploader | ✅ Extracted | useDocumentUpload | 🔄 In Progress | 🔴 High |
| useQueryParams | ✅ Extracted | usePropertyFilters | ⏳ Pending | 🔴 High |
| useModal | ✅ Extracted | useDialog | ⏳ Pending | 🔴 High |
| useLocalStorage | ✅ Extracted | useLocalStorage | ⏳ Pending | 🟡 Medium |
| useToggle | ✅ Extracted | useToggle | ✅ Ready | 🟢 Low |
| useClipboard | ✅ Extracted | useClipboard | ⏳ Pending | 🟢 Low |
| useViewPort | ✅ Extracted | useViewport | ⏳ Pending | 🟢 Low |
| useRangeSlider | ✅ Extracted | N/A | ❌ Skip | - |
| useFetchData | ✅ Extracted | N/A | ❌ Skip | - |
| useCountdown | ✅ Extracted | N/A | ❌ Skip | - |

---

## Next Steps

1. ✅ Extract all hooks - COMPLETE
2. ✅ Analyze hooks - COMPLETE
3. 🔄 Create `useDocumentUpload` - IN PROGRESS
4. ⏳ Create `usePropertyFilters`
5. ⏳ Create `useDialog`
6. ⏳ Enhance `useLocalStorage`
7. ⏳ Copy `useToggle` as-is
8. ⏳ Adapt `useClipboard`
9. ⏳ Create barrel export (`index.ts`)
10. ⏳ Documentation
