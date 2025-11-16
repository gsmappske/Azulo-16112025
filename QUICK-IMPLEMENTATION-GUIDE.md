# Quick Implementation Guide: Action Buttons & Red Negatives

## For Adding to New Pages (5-Minute Guide)

### Step 1: Update Imports (30 seconds)

Add to your page's import statement:
```typescript
import { 
  formatCurrencyWithColor, 
  EditIcon, 
  ViewIcon, 
  DeleteIcon, 
  ACTION_BUTTON_STYLES 
} from '../constants';
```

---

### Step 2: Add Actions Column (2 minutes)

Find your `columnDefinitions` array and add:
```typescript
{ 
  id: 'actions', 
  header: 'Actions', 
  accessor: 'id' as const, 
  defaultVisible: true, 
  render: (row: YourRowType) => (
    <div className="flex items-center gap-2">
      <button
        onClick={(e) => { e.stopPropagation(); handleView(row); }}
        className={ACTION_BUTTON_STYLES.view}
        title="View"
      >
        <ViewIcon className="w-4 h-4" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); handleEdit(row); }}
        className={ACTION_BUTTON_STYLES.edit}
        title="Edit"
      >
        <EditIcon className="w-4 h-4" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); handleDelete(row); }}
        className={ACTION_BUTTON_STYLES.delete}
        title="Delete"
      >
        <DeleteIcon className="w-4 h-4" />
      </button>
    </div>
  )
}
```

**Important**: 
- Replace `YourRowType` with actual type (e.g., `Contact`, `Product`)
- Replace `handleView`, `handleEdit`, `handleDelete` with your actual handlers
- Use `e.stopPropagation()` if the table row itself is clickable

---

### Step 3: Update Currency Columns (2 minutes)

Find columns that display amounts (Total, Balance, Price, etc.) and replace:

**Before:**
```typescript
{ 
  id: 'total', 
  header: 'Total', 
  accessor: 'total' as const, 
  render: (row) => formatCurrency(row.total, settings.financial.baseCurrency) 
}
```

**After:**
```typescript
{ 
  id: 'total', 
  header: 'Total', 
  accessor: 'total' as const, 
  render: (row) => {
    const { formatted, isNegative } = formatCurrencyWithColor(row.total, settings.financial.baseCurrency);
    return <span className={isNegative ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>{formatted}</span>;
  }
}
```

---

### Step 4: Test (30 seconds)

1. Check the table displays action buttons
2. Verify buttons trigger correct actions
3. Look for negative amounts (if any) and confirm they're red
4. Toggle dark mode and check visibility

---

## Common Pages to Update

### Priority 1 (High Traffic)
- ✅ Dashboard - **DONE**
- ✅ Sales (Quotes, Orders, Invoices) - **DONE**
- ✅ Purchases (POs, Bills) - **DONE**
- ⏳ Contacts
- ⏳ Products
- ⏳ Accounting (Chart of Accounts, Journals)

### Priority 2 (Medium Traffic)
- ⏳ Reports (Profit & Loss, Balance Sheet)
- ⏳ Projects
- ⏳ Inventory
- ⏳ Payroll
- ⏳ CRM (Leads, Opportunities)

### Priority 3 (Low Traffic)
- ⏳ Settings pages
- ⏳ User management
- ⏳ Audit logs

---

## Special Cases

### Case 1: KPI Cards with Negative Values

**Example: Dashboard Revenue Card**
```tsx
<KpiCard
  title="Net Profit"
  value={(() => {
    const { formatted, isNegative } = formatCurrencyWithColor(netProfit, settings.financial.baseCurrency);
    return <span className={isNegative ? 'text-red-600 dark:text-red-400' : ''}>{formatted}</span>;
  })()}
  change={`${profitMargin}% margin`}
  changeType={netProfit >= 0 ? "increase" : "decrease"}
  icon={<ChartIcon className="w-6 h-6"/>}
/>
```

**Why IIFE?**: React component props need immediate evaluation, so we use an immediately invoked function expression.

---

### Case 2: Inline Totals in Modals/Forms

**Example: Invoice Modal Total**
```tsx
<div className="flex justify-between font-bold text-lg">
  <p>Total:</p>
  <p>
    {(() => {
      const { formatted, isNegative } = formatCurrencyWithColor(doc.total, settings.financial.baseCurrency);
      return <span className={isNegative ? 'text-red-600 dark:text-red-400' : ''}>{formatted}</span>;
    })()}
  </p>
</div>
```

---

### Case 3: Conditional Action Buttons

Sometimes you only want certain buttons based on status:

```tsx
render: (row) => (
  <div className="flex items-center gap-2">
    <button className={ACTION_BUTTON_STYLES.view} title="View">
      <ViewIcon className="w-4 h-4" />
    </button>
    
    {/* Only show Edit if not completed */}
    {row.status !== 'Completed' && (
      <button className={ACTION_BUTTON_STYLES.edit} title="Edit">
        <EditIcon className="w-4 h-4" />
      </button>
    )}
    
    {/* Only show Delete if draft */}
    {row.status === 'Draft' && (
      <button className={ACTION_BUTTON_STYLES.delete} title="Delete">
        <DeleteIcon className="w-4 h-4" />
      </button>
    )}
  </div>
)
```

---

### Case 4: Mobile Card Views

For mobile card layouts with amounts:

```tsx
<div className="flex justify-between items-center">
  <p className="font-bold text-base">
    {(() => {
      const { formatted, isNegative } = formatCurrencyWithColor(order.total, settings.financial.baseCurrency);
      return <span className={isNegative ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-100'}>{formatted}</span>;
    })()}
  </p>
  <span className="status-badge">{order.status}</span>
</div>
```

---

## Troubleshooting

### Problem: Buttons not showing
**Solution**: Check if 'actions' is in visibleColumns state (if using column visibility toggle)

### Problem: Buttons trigger row click
**Solution**: Add `e.stopPropagation()` to button onClick handlers

### Problem: Red negative not visible in dark mode
**Solution**: Ensure you're using `dark:text-red-400` not `dark:text-red-600`

### Problem: Icons too small/large
**Solution**: Use `w-4 h-4` for standard buttons, adjust if needed

### Problem: Buttons not aligned
**Solution**: Wrap in `<div className="flex items-center gap-2">`

---

## Copy-Paste Templates

### Template A: View + Edit + Delete
```tsx
<div className="flex items-center gap-2">
  <button onClick={(e) => { e.stopPropagation(); handleView(row); }} className={ACTION_BUTTON_STYLES.view} title="View">
    <ViewIcon className="w-4 h-4" />
  </button>
  <button onClick={(e) => { e.stopPropagation(); handleEdit(row); }} className={ACTION_BUTTON_STYLES.edit} title="Edit">
    <EditIcon className="w-4 h-4" />
  </button>
  <button onClick={(e) => { e.stopPropagation(); handleDelete(row); }} className={ACTION_BUTTON_STYLES.delete} title="Delete">
    <DeleteIcon className="w-4 h-4" />
  </button>
</div>
```

### Template B: Red Negative Amount
```tsx
{(() => {
  const { formatted, isNegative } = formatCurrencyWithColor(amount, settings.financial.baseCurrency);
  return <span className={isNegative ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>{formatted}</span>;
})()}
```

### Template C: Full Column Definition with Actions
```tsx
{ 
  id: 'actions', 
  header: 'Actions', 
  accessor: 'id' as const, 
  defaultVisible: true, 
  render: (row: RowType) => (
    <div className="flex items-center gap-2">
      <button onClick={(e) => { e.stopPropagation(); console.log('View', row); }} className={ACTION_BUTTON_STYLES.view} title="View">
        <ViewIcon className="w-4 h-4" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); console.log('Edit', row); }} className={ACTION_BUTTON_STYLES.edit} title="Edit">
        <EditIcon className="w-4 h-4" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); console.log('Delete', row); }} className={ACTION_BUTTON_STYLES.delete} title="Delete">
        <DeleteIcon className="w-4 h-4" />
      </button>
    </div>
  )
}
```

---

## Before/After Examples

### Before:
```tsx
{ id: 'total', header: 'Total', render: (row) => formatCurrency(row.total, 'KES') }
```
**Issues**: No red for negatives, no visual consistency

### After:
```tsx
{ 
  id: 'total', 
  header: 'Total', 
  render: (row) => {
    const { formatted, isNegative } = formatCurrencyWithColor(row.total, settings.financial.baseCurrency);
    return <span className={isNegative ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>{formatted}</span>;
  }
}
```
**Benefits**: Red negatives, dark mode support, bold font for emphasis

---

## Estimated Time Per Page

| Page Type | Complexity | Estimated Time |
|-----------|------------|----------------|
| Simple list | Low | 5-10 min |
| Multi-table page | Medium | 15-20 min |
| Complex dashboard | High | 30-45 min |

**Average**: ~15 minutes per page

---

## Quick Win: Contacts Page

1. Open `pages/Contacts.tsx`
2. Add imports (see Step 1)
3. Find contactColumns or similar
4. Add actions column (see Template C)
5. Save and test

**Time**: 5 minutes  
**Impact**: Immediate visual consistency

---

## Questions?

Refer to:
- `UI-STANDARDIZATION-SUMMARY.md` - Full technical documentation
- `ACTION-BUTTON-VISUAL-REFERENCE.md` - Visual design reference
- `constants.tsx` - Source code for icons and styles

---

**Last Updated**: January 2025  
**Version**: 1.0
