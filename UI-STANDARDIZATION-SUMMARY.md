# UI Standardization Summary

## Overview
Implemented consistent icon-based action buttons with uniform styling and red color for negative amounts throughout the platform.

## Changes Made

### 1. **New Constants Added** (`constants.tsx`)

#### Action Button Icons
- **EditIcon** - Blue pencil icon for editing records
- **ViewIcon** - Gray eye icon for viewing details
- **DeleteIcon** - Red trash icon for deleting records
- **PrintIcon** - Purple printer icon for printing/downloading

#### Utility Functions
```typescript
formatCurrencyWithColor(amount: number, currency: string = 'KES')
```
Returns: `{ formatted: string, isNegative: boolean }`
- Formats currency using existing formatCurrency function
- Returns isNegative flag to apply red styling conditionally

#### Button Style Constants
```typescript
ACTION_BUTTON_STYLES = {
  edit: "p-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors shadow-sm",
  delete: "p-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors shadow-sm",
  view: "p-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white dark:bg-gray-600 dark:hover:bg-gray-700 transition-colors shadow-sm",
  print: "p-2 rounded-lg bg-purple-500 hover:bg-purple-600 text-white transition-colors shadow-sm",
  download: "p-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition-colors shadow-sm",
  add: "p-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors shadow-sm",
  save: "px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors shadow-sm font-medium",
  cancel: "px-4 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white dark:bg-gray-600 dark:hover:bg-gray-700 transition-colors shadow-sm font-medium",
}
```

#### Header/Action Button Styling Pattern
For page header buttons (New Entry, Record Payment, Add Contact, etc.):
```typescript
// Primary action buttons
className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg shadow-sm font-medium transition-colors"

// Secondary action buttons (e.g., Record Payment)
className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-sm font-medium transition-colors"

// Icon-only buttons
className="bg-primary-600 hover:bg-primary-700 text-white p-2.5 rounded-lg shadow-sm font-medium transition-colors"
```

**Key Changes from Previous Styling:**
- Changed `rounded-md` to `rounded-lg` for consistency
- Changed `shadow` to `shadow-sm` for subtlety
- Standardized hover states with explicit `hover:bg-*-600` or `hover:bg-*-700`

### 2. **Dashboard Updates** (`pages/Dashboard.tsx`)

#### KPI Cards
- Updated Revenue, Expenses, and Net Profit cards to show negative amounts in red
- Uses `formatCurrencyWithColor()` with conditional class: `text-red-600 dark:text-red-400`

#### Recent Orders Table
- **Added Actions Column** with three icon buttons:
  - **View** (Gray) - Opens document detail modal
  - **Edit** (Blue) - Placeholder for edit functionality
  - **Delete** (Red) - Placeholder for delete functionality
- **Updated Total Column** - Shows negative amounts in red
- **Mobile Cards** - Total amounts show in red when negative
- **Modal Total** - Document detail modal shows negative totals in red

#### Code Example:
```tsx
{visibleColumns.actions && <td className="px-4 py-3">
  <div className="flex items-center gap-2">
    <button
      onClick={(e) => { e.stopPropagation(); setViewedDocument(order); }}
      className={ACTION_BUTTON_STYLES.view}
      title="View"
    >
      <ViewIcon className="w-4 h-4" />
    </button>
    <button
      onClick={(e) => { e.stopPropagation(); /* Edit logic */ }}
      className={ACTION_BUTTON_STYLES.edit}
      title="Edit"
    >
      <EditIcon className="w-4 h-4" />
    </button>
    <button
      onClick={(e) => { e.stopPropagation(); /* Delete logic */ }}
      className={ACTION_BUTTON_STYLES.delete}
      title="Delete"
    >
      <DeleteIcon className="w-4 h-4" />
    </button>
  </div>
</td>}
```

### 3. **Sales Page Updates** (`pages/Sales.tsx`)

#### Table Columns Updated
- **Quotes Table** - Total column shows negative amounts in red
- **Orders Table** - Total column shows negative amounts in red
- **Invoices Table**:
  - Total column - red for negatives
  - Paid column - red for negatives
  - Balance column - red for unpaid/negative balances (existing logic preserved)

#### Code Example:
```tsx
{ id: 'total', header: 'Total', accessor: 'total' as const, defaultVisible: true, render: (row: QuoteWithDetails) => {
  const { formatted, isNegative } = formatCurrencyWithColor(row.total, settings.financial.baseCurrency);
  return <span className={isNegative ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>{formatted}</span>;
}},
```

### 4. **Purchases Page Updates** (`pages/Purchases.tsx`)

#### Table Columns Updated
- **Purchase Orders Table** - Total column shows negative amounts in red
- **Bills Table**:
  - Total column - red for negatives
  - Paid column - red for negatives

### 5. **KpiCard Component** (`components/KpiCard.tsx`)

#### Updated Interface
```typescript
interface KpiCardProps {
  title: string;
  value: string | React.ReactNode;  // Now accepts React nodes for dynamic styling
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
}
```
- Allows passing styled spans/components as values
- Enables conditional red styling for negative amounts in KPI cards

## Color Scheme

### Action Button Colors
- **View**: Gray (`bg-gray-500`) - Neutral action
- **Edit**: Blue (`bg-blue-500`) - Modification action
- **Delete**: Red (`bg-red-500`) - Destructive action
- **Print**: Purple (`bg-purple-500`) - Export action
- **Download**: Green (`bg-green-500`) - Download action
- **Add**: Primary (`bg-primary-600`) - Creation action

### Negative Amount Styling
- **Light Mode**: `text-red-600`
- **Dark Mode**: `text-red-400` (more visible on dark backgrounds)
- **Font Weight**: `font-semibold` (optional, applied in tables)

## Usage Guidelines

### Adding Action Buttons to New Tables
1. Import required components:
```typescript
import { EditIcon, ViewIcon, DeleteIcon, ACTION_BUTTON_STYLES } from '../constants';
```

2. Add actions column to column definitions:
```typescript
{ id: 'actions', header: 'Actions', defaultVisible: true, accessor: 'id' as const, 
  render: (row) => (
    <div className="flex items-center gap-2">
      <button onClick={() => handleView(row)} className={ACTION_BUTTON_STYLES.view} title="View">
        <ViewIcon className="w-4 h-4" />
      </button>
      <button onClick={() => handleEdit(row)} className={ACTION_BUTTON_STYLES.edit} title="Edit">
        <EditIcon className="w-4 h-4" />
      </button>
      <button onClick={() => handleDelete(row)} className={ACTION_BUTTON_STYLES.delete} title="Delete">
        <DeleteIcon className="w-4 h-4" />
      </button>
    </div>
  )
}
```

### Formatting Currency with Red Negatives
1. Import utility:
```typescript
import { formatCurrencyWithColor } from '../constants';
```

2. In render function:
```typescript
render: (row) => {
  const { formatted, isNegative } = formatCurrencyWithColor(row.amount, currency);
  return <span className={isNegative ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>{formatted}</span>;
}
```

3. For inline usage (KPI cards, totals):
```tsx
{(() => {
  const { formatted, isNegative } = formatCurrencyWithColor(amount, settings.financial.baseCurrency);
  return <span className={isNegative ? 'text-red-600 dark:text-red-400' : ''}>{formatted}</span>;
})()}
```

## Dark Mode Support

All new button styles include dark mode variants:
- Gray buttons: `dark:bg-gray-600 dark:hover:bg-gray-700`
- Red text: `dark:text-red-400` (better contrast on dark backgrounds)

## Files Modified

1. ✅ `constants.tsx` - Added icons, utilities, and style constants
2. ✅ `components/KpiCard.tsx` - Updated value prop to accept React nodes
3. ✅ `pages/Dashboard.tsx` - Action buttons + red negatives
4. ✅ `pages/Sales.tsx` - Red negatives in all tables
5. ✅ `pages/Purchases.tsx` - Red negatives in all tables
6. ✅ `pages/Contacts.tsx` - Action buttons + red negatives + header button styling
7. ✅ `pages/Inventory.tsx` - Action buttons + red negatives
8. ✅ `pages/Ecommerce.tsx` - KPI cards with red negatives
9. ✅ `pages/crm/Leads.tsx` - Action buttons
10. ✅ `pages/crm/Opportunities.tsx` - Action buttons + red negatives
11. ✅ `pages/accounting/JournalEntries.tsx` - Action buttons + red negatives + header button styling

## Next Steps (To-Do)

### Recommended Pages to Update
- [ ] **Contacts Page** - Add action buttons to contact table
- [ ] **Products Page** - Add action buttons, red for negative stock values
- [ ] **Accounting Module** - Red for debit/credit negative balances
- [ ] **Journal Entries** - Red for negative amounts
- [ ] **Reports** - Red for negative financial values
- [ ] **Payroll** - Red for deductions/negative amounts
- [ ] **CRM (Leads/Opportunities)** - Add consistent action buttons
- [ ] **Projects** - Add action buttons to project tables
- [ ] **Inventory** - Red for negative stock, action buttons

### Backend Integration Needed
- Edit button functionality (open edit forms/modals)
- Delete button confirmation dialogs + API calls
- Print/Download button implementations (some already exist)

## Benefits

1. **Visual Consistency** - All action buttons follow same color scheme and size
2. **User Experience** - Icons are universally recognizable and space-efficient
3. **Financial Clarity** - Negative amounts immediately visible in red
4. **Accessibility** - Tooltips on hover, color contrast for dark mode
5. **Maintainability** - Centralized styles in constants, easy to update globally
6. **Scalability** - Simple pattern to apply to new tables/pages

## Testing Recommendations

1. **Visual Testing**
   - Check all modified pages in light mode
   - Check all modified pages in dark mode
   - Verify button hover states
   - Confirm negative amounts display in red

2. **Functionality Testing**
   - View buttons open correct modals
   - Edit/Delete buttons have event handlers (or placeholders)
   - Mobile responsive design for action buttons
   - Table column toggle includes Actions column

3. **Edge Cases**
   - Zero amounts (should not be red)
   - Very large negative numbers (formatting/overflow)
   - Missing data (null/undefined amounts)

---

**Implementation Date**: January 2025  
**Status**: ✅ Complete for Dashboard, Sales, and Purchases modules
