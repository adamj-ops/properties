# shadcn/ui Components Needed for Phase 2: Property Pages

## ✅ Already Installed (7 components)

You already have these:
- ✅ `button` - Buttons for actions
- ✅ `card` - Property cards, info containers
- ✅ `input` - Text inputs for forms
- ✅ `label` - Form labels
- ✅ `form` - Form wrapper (TanStack Form compatible)
- ✅ `dropdown-menu` - Action menus, filters
- ✅ `avatar` - User/agent avatars

---

## 📦 Components to Install for Property Pages

### 🔴 **High Priority** (Install First - Core Pages)

These are essential for property list, grid, and details pages:

```bash
# Property List/Grid View
npx shadcn@latest add badge          # Property status badges
npx shadcn@latest add select         # Filter dropdowns
npx shadcn@latest add checkbox       # Multi-select filters
npx shadcn@latest add slider         # Price range filter
npx shadcn@latest add separator      # Visual dividers

# Property Details Page
npx shadcn@latest add tabs           # Organize property info sections
npx shadcn@latest add dialog         # Image lightbox, contact forms
npx shadcn@latest add carousel       # Property image gallery
npx shadcn@latest add aspect-ratio   # Image aspect ratios

# Data Display
npx shadcn@latest add table          # Property listings table view
npx shadcn@latest add skeleton       # Loading states
npx shadcn@latest add alert          # Error/success messages
```

**Commands (copy/paste ready):**
```bash
npx shadcn@latest add badge select checkbox slider separator tabs dialog carousel aspect-ratio table skeleton alert
```

---

### 🟡 **Medium Priority** (Install Next - Forms & Advanced Features)

For the "Add Property" form and advanced filtering:

```bash
# Add Property Form
npx shadcn@latest add textarea       # Description fields
npx shadcn@latest add radio-group    # Property type selection
npx shadcn@latest add switch         # Toggle features/amenities
npx shadcn@latest add calendar       # Available date picker
npx shadcn@latest add popover        # Calendar popover, help tooltips

# Advanced Features
npx shadcn@latest add command        # Property search (Cmd+K)
npx shadcn@latest add combobox       # Location autocomplete
npx shadcn@latest add scroll-area    # Long amenity lists
npx shadcn@latest add sheet          # Mobile filter sidebar
```

**Commands (copy/paste ready):**
```bash
npx shadcn@latest add textarea radio-group switch calendar popover command combobox scroll-area sheet
```

---

### 🟢 **Nice to Have** (Install Later - Polish)

For enhanced UX and polish:

```bash
# User Feedback
npx shadcn@latest add toast          # Upload success/error notifications
npx shadcn@latest add tooltip        # Icon explanations
npx shadcn@latest add progress       # Upload progress bar

# Advanced UI
npx shadcn@latest add accordion      # FAQ, amenity groups
npx shadcn@latest add hover-card     # Property quick preview
npx shadcn@latest add context-menu   # Right-click actions
npx shadcn@latest add breadcrumb     # Navigation path
```

**Commands (copy/paste ready):**
```bash
npx shadcn@latest add toast tooltip progress accordion hover-card context-menu breadcrumb
```

---

## 📊 Component Usage by Page

### **Property List Page** (list view)
- ✅ Card (property cards)
- ✅ Button (actions)
- 🔴 Badge (status)
- 🔴 Select (sort, filter)
- 🔴 Checkbox (multi-select)
- 🔴 Slider (price range)
- 🔴 Skeleton (loading)
- 🟡 Sheet (mobile filters)
- 🟡 Command (search)

### **Property Grid Page** (card grid)
- ✅ Card (property cards)
- ✅ Button (actions)
- 🔴 Badge (status)
- 🔴 Aspect-ratio (images)
- 🔴 Skeleton (loading)
- 🟢 Hover-card (quick preview)

### **Property Details Page**
- ✅ Card (info sections)
- ✅ Button (contact, save)
- 🔴 Badge (status, features)
- 🔴 Tabs (overview, photos, location)
- 🔴 Carousel (image gallery)
- 🔴 Dialog (image lightbox)
- 🔴 Separator (sections)
- 🔴 Table (details table)
- 🟢 Accordion (amenities)
- 🟢 Tooltip (info icons)

### **Add Property Page** (form)
- ✅ Form (form wrapper)
- ✅ Input (text fields)
- ✅ Label (field labels)
- ✅ Button (submit, next)
- 🔴 Select (dropdowns)
- 🟡 Textarea (description)
- 🟡 Radio-group (property type)
- 🟡 Switch (amenities)
- 🟡 Calendar (availability)
- 🟡 Combobox (location)
- 🟢 Progress (form wizard)
- 🟢 Toast (success/error)

---

## 🎯 **Recommended Installation Order**

### **Step 1: Core Components** (Do This First)
```bash
npx shadcn@latest add badge select checkbox slider separator tabs dialog carousel aspect-ratio table skeleton alert
```
These enable basic property browsing and details.

### **Step 2: Form Components** (Before Building Add Property)
```bash
npx shadcn@latest add textarea radio-group switch calendar popover combobox scroll-area sheet
```
These enable property creation forms.

### **Step 3: Polish Components** (After Basic Pages Work)
```bash
npx shadcn@latest add toast tooltip progress accordion hover-card context-menu breadcrumb
```
These enhance the user experience.

---

## 📝 **Quick Reference Table**

| Component | Page(s) | Priority | Purpose |
|-----------|---------|----------|---------|
| **badge** | All | 🔴 High | Property status, features |
| **select** | List, Add | 🔴 High | Filters, dropdowns |
| **checkbox** | List, Add | 🔴 High | Multi-select filters |
| **slider** | List | 🔴 High | Price range |
| **tabs** | Details | 🔴 High | Organize content |
| **dialog** | Details, Add | 🔴 High | Modals, lightbox |
| **carousel** | Details | 🔴 High | Image gallery |
| **table** | List, Details | 🔴 High | Data display |
| **skeleton** | All | 🔴 High | Loading states |
| **textarea** | Add | 🟡 Medium | Long text |
| **radio-group** | Add | 🟡 Medium | Options |
| **switch** | Add | 🟡 Medium | Boolean options |
| **calendar** | Add, List | 🟡 Medium | Date picker |
| **command** | List | 🟡 Medium | Search |
| **combobox** | Add | 🟡 Medium | Autocomplete |
| **sheet** | List (mobile) | 🟡 Medium | Mobile drawer |
| **toast** | All | 🟢 Polish | Notifications |
| **tooltip** | All | 🟢 Polish | Help text |
| **progress** | Add | 🟢 Polish | Wizard progress |

---

## 💡 **Installation Tips**

1. **Install in batches** - Don't install all at once, do by priority
2. **Test as you go** - Make sure each component works
3. **Check for duplicates** - Some components depend on others (auto-installed)
4. **Lucide icons** - Already configured in your `components.json`

---

## ⚡ **One-Command Install** (All Components)

If you want to install everything at once:

```bash
npx shadcn@latest add badge select checkbox slider separator tabs dialog carousel aspect-ratio table skeleton alert textarea radio-group switch calendar popover command combobox scroll-area sheet toast tooltip progress accordion hover-card context-menu breadcrumb
```

⚠️ **Warning**: This installs 27 new components. Better to do in batches!

---

## ✅ **Total Component Count**

- Already have: **7 components**
- Need to install: **27 components**
- **Total**: 34 shadcn/ui components for complete property pages

---

## 🚀 **Ready to Start?**

Once you've installed the **High Priority (🔴)** components, I'm ready to begin Phase 2!

**Minimum to start:**
```bash
npx shadcn@latest add badge select checkbox slider separator tabs dialog carousel aspect-ratio table skeleton alert
```

Let me know when you're ready! 🎉
