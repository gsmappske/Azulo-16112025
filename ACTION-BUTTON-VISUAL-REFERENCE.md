# Action Button Visual Reference

## Icon Button Examples

### View Button (Gray)
```tsx
<button className={ACTION_BUTTON_STYLES.view} title="View">
  <ViewIcon className="w-4 h-4" />
</button>
```
**Color**: Gray (500) → `#6B7280`  
**Use Case**: Viewing details without modification  
**Example**: View order details, view document preview

---

### Edit Button (Blue)
```tsx
<button className={ACTION_BUTTON_STYLES.edit} title="Edit">
  <EditIcon className="w-4 h-4" />
</button>
```
**Color**: Blue (500) → `#3B82F6`  
**Use Case**: Editing/modifying existing records  
**Example**: Edit invoice, modify customer details

---

### Delete Button (Red)
```tsx
<button className={ACTION_BUTTON_STYLES.delete} title="Delete">
  <DeleteIcon className="w-4 h-4" />
</button>
```
**Color**: Red (500) → `#EF4444`  
**Use Case**: Deleting/removing records (destructive action)  
**Example**: Delete quote, remove line item

---

### Print Button (Purple)
```tsx
<button className={ACTION_BUTTON_STYLES.print} title="Print">
  <PrintIcon className="w-4 h-4" />
</button>
```
**Color**: Purple (500) → `#A855F7`  
**Use Case**: Printing or downloading documents  
**Example**: Print invoice, download receipt

---

### Add Button (Primary)
```tsx
<button className={ACTION_BUTTON_STYLES.add} title="Add">
  <PlusIcon className="w-4 h-4" />
</button>
```
**Color**: Primary (600) → `#2563EB` (default)  
**Use Case**: Creating new records  
**Example**: Add customer, create new order

---

## Currency Color Examples

### Positive Amount (Default)
```tsx
KES 150,000.00
```
**Color**: Default text color  
**Classes**: `text-gray-900 dark:text-gray-100`

---

### Negative Amount (Red)
```tsx
KES -25,000.00
```
**Color**: Red  
**Classes**: `text-red-600 dark:text-red-400`  
**Font**: Optionally bold with `font-semibold`

---

### Zero Amount
```tsx
KES 0.00
```
**Color**: Default text color  
**Note**: Zero is not considered negative

---

## Table Action Button Layout

Standard 3-button layout (most common):

```
┌──────────────────────────────────────────────────┐
│  Order ID  │  Customer  │  Date  │  Total  │ Actions │
├──────────────────────────────────────────────────┤
│  ORD-001   │  John Doe  │ Jan 15 │ $500.00 │ [👁️][✏️][🗑️] │
└──────────────────────────────────────────────────┘
                                          View Edit Delete
```

**Spacing**: `gap-2` between buttons  
**Size**: `w-4 h-4` icons  
**Padding**: `p-2` on buttons

---

## Color Palette Summary

| Action   | Light Mode      | Dark Mode       | Hex Color |
|----------|-----------------|-----------------|-----------|
| View     | bg-gray-500     | bg-gray-600     | #6B7280   |
| Edit     | bg-blue-500     | (same)          | #3B82F6   |
| Delete   | bg-red-500      | (same)          | #EF4444   |
| Print    | bg-purple-500   | (same)          | #A855F7   |
| Download | bg-green-500    | (same)          | #10B981   |
| Add      | bg-primary-600  | (same)          | #2563EB   |

| Amount Type | Light Mode      | Dark Mode       |
|-------------|-----------------|-----------------|
| Positive    | text-gray-900   | text-gray-100   |
| Negative    | text-red-600    | text-red-400    |

---

## Button States

### Default State
```css
p-2 rounded-lg bg-blue-500 text-white shadow-sm
```

### Hover State
```css
hover:bg-blue-600
```

### With Transition
```css
transition-colors
```
- Smooth color transition on hover (200ms default)

---

## Responsive Behavior

### Desktop (md and above)
- Full table with action buttons visible
- Buttons arranged horizontally
- Tooltips show on hover

### Mobile (below md)
- Cards view instead of table
- Action buttons may be hidden or in dropdown menu
- Tap to view, swipe actions possible

---

## Accessibility Features

1. **Title Attribute**: Tooltip on hover
   ```tsx
   title="View"
   ```

2. **Icon Size**: `w-4 h-4` (16px) - WCAG AA compliant clickable area with padding

3. **Color Contrast**:
   - White text on colored backgrounds meets WCAG AA
   - Dark mode adjustments for visibility

4. **Focus States**: Built into Tailwind defaults

---

## Implementation Checklist

When adding action buttons to a new table:

- [ ] Import required icons and styles from constants
- [ ] Add 'actions' column to columnDefinitions
- [ ] Set defaultVisible: true
- [ ] Create button container with flex and gap-2
- [ ] Add event handlers for each action
- [ ] Include e.stopPropagation() if row is clickable
- [ ] Add title attributes for tooltips
- [ ] Test in both light and dark modes
- [ ] Verify mobile responsiveness
- [ ] Check keyboard navigation

---

## Common Patterns

### Pattern 1: View, Edit, Delete (Most Common)
Used for: Orders, Invoices, Quotes, Contacts, Products
```tsx
<button className={ACTION_BUTTON_STYLES.view}><ViewIcon className="w-4 h-4" /></button>
<button className={ACTION_BUTTON_STYLES.edit}><EditIcon className="w-4 h-4" /></button>
<button className={ACTION_BUTTON_STYLES.delete}><DeleteIcon className="w-4 h-4" /></button>
```

### Pattern 2: View, Print, Edit
Used for: Documents, Reports
```tsx
<button className={ACTION_BUTTON_STYLES.view}><ViewIcon className="w-4 h-4" /></button>
<button className={ACTION_BUTTON_STYLES.print}><PrintIcon className="w-4 h-4" /></button>
<button className={ACTION_BUTTON_STYLES.edit}><EditIcon className="w-4 h-4" /></button>
```

### Pattern 3: View Only (Read-only data)
Used for: Transactions, Audit logs
```tsx
<button className={ACTION_BUTTON_STYLES.view}><ViewIcon className="w-4 h-4" /></button>
```

---

## Animation & Interaction

### Button Hover Animation
- Background color darkens by 100 on hover
- Smooth transition with `transition-colors`
- Shadow remains constant (no shadow elevation)

### Icon Sizing
- Standard: `w-4 h-4` (16px × 16px)
- Large (for headers): `w-5 h-5` (20px × 20px)
- Small (for compact tables): `w-3.5 h-3.5` (14px × 14px)

### Spacing in Action Cell
```css
flex items-center gap-2
```
- 8px gap between buttons
- Vertically centered
- Horizontally aligned

---

## Dark Mode Considerations

### Button Colors
Most buttons keep same bg color in dark mode except:
- **View/Cancel buttons**: Switch from gray-500 to gray-600 for better contrast

### Text Colors
- Positive amounts: `text-gray-100` (lighter for dark background)
- Negative amounts: `text-red-400` (lighter red for visibility)

### Testing
Always test color combinations in both modes:
1. Light mode on white backgrounds
2. Dark mode on gray-800/900 backgrounds
3. Check button hover states
4. Verify text contrast ratios

---

**Design System Version**: 1.0  
**Last Updated**: January 2025
