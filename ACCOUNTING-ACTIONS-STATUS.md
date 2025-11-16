# Accounting Reports ActionsDropdown Status

## ✅ Completed:
- **JournalEntries.tsx** - Already updated with ActionsDropdown
- **AuditTrail.tsx** - ✅ Updated with ActionsDropdown
- **AccountActivity.tsx** - ✅ Updated with ActionsDropdown

## 📝 Need Updates:
- **TrialBalance.tsx** - Has export dropdown
- **ProfitLoss.tsx** - Has export dropdown  
- **BalanceSheet.tsx** - Has export dropdown
- **ManagementAccounts.tsx** - Has export dropdown
- **CreditorsList.tsx** - Has export dropdown
- **DebtorsList.tsx** - Has export dropdown
- **CashFlowStatement.tsx** - Has export dropdown
- **GeneralLedger.tsx** - Has export dropdown
- **CustomerStatement.tsx** - Has export dropdown
- **SupplierStatement.tsx** - Has export dropdown
- **SalesByCustomer.tsx** - Has export dropdown
- **PurchasesBySupplier.tsx** - Has export dropdown
- **AccountsList.tsx** - Has export dropdown

## Status:
🔄 In Progress: Adding imports complete for major reports
📋 Next: Replace export dropdown implementations with ActionsDropdown

## Notes:
All major accounting reports with export functionality need the standardized three-dot Actions button to match the main modules (Sales, Purchases, Contacts, Inventory, Assets).

The pattern is:
1. Add `import ActionsDropdown from '../../components/ActionsDropdown';`
2. Replace export dropdown with `<ActionsDropdown isOpen={} onToggle={} onExportExcel={} onExportPDF={} onEmailReport={} />`
3. Remove separate email buttons since email is included in ActionsDropdown
4. Update state management to use ActionsDropdown pattern