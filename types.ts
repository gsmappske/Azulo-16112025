// FIX: Add ModuleName type export
export type ModuleName =
  | 'sales'
  | 'purchases'
  | 'inventory'
  | 'contacts'
  | 'accounting'
  | 'payroll'
  | 'crm'
  | 'ecommerce'
  | 'banking'
  | 'documents'
  | 'projects'
  | 'pos'
  | 'hospital'
  | 'pms'
  | 'logistics'
  | 'insurance'
  | 'assets'
  | 'library';

// FIX: Add and export Company interface to resolve missing type error.
export interface Company {
  id: string;
  name: string;
  baseCurrency: string;
  subscriptions: ModuleName[];
  status: 'Active' | 'Suspended' | 'Trial';
  subscriptionPlanId?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number; // per month
  modules: ModuleName[];
  description?: string;
  priceSuffix?: string;
}


export interface Branch {
  id: string;
  name: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Location {
  id: string;
  name: string;
  branchId: string;
}

export interface DocumentUpload {
  id: string;
  name: string;
  type: string; // MIME type or 'folder'
  size: number; // in bytes, 0 for folders
  data?: string; // base64 encoded data, empty for folders
  uploadedAt: string; // ISO string
  contactId?: string;
  category?: 'Contract' | 'Invoice' | 'Receipt' | 'Identification' | 'Legal' | 'Other';
  tags?: string[];
  uploadedBy?: string; // User ID
  parentId?: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Contact {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone: string;
  registeredDate: string;
  totalOrders?: number;
  totalSpent?: number;
  type: 'Customer' | 'Supplier' | 'Employee' | 'User';
  status: 'Active' | 'Inactive' | 'Lead' | 'Invited';
  company?: string;
  // New comprehensive fields
  category: 'Individual' | 'Company';
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  taxId?: string;
  industry?: string;
  website?: string;
  photo?: string; // URL or base64 string
  defaultPaymentTerms?: string;
  // Payroll fields
  idNumber?: string; // National ID number
  department?: string;
  jobTitle?: string;
  basicSalary?: number;
  housingBenefit?: number;
  carBenefit?: number;
  telephoneBenefit?: number;
  kraPin?: string; // Kenya Revenue Authority PIN
  nssfNumber?: string; // National Social Security Fund No.
  shaNumber?: string; // Social Health Authority No. (formerly NHIF)
  disabilityStatus?: 'Yes' | 'No';
  residentialStatus?: 'Resident' | 'Non-Resident';
  employeeType?: 'Primary' | 'Secondary';
  // CRM Fields
  source?: 'Lead Conversion' | 'Manual' | 'Import';
  ownerId?: string; // User ID
  // User fields
  roleId?: string;
  lastLogin?: string; // ISO string
  documentIds?: string[];
  isSuperAdmin?: boolean;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Product {
  id: string;
  name: string;
  sku?: string;
  barcode?: string;
  type: 'Product' | 'Service' | 'Digital';
  category: string;
  description?: string;
  salePrice: number;
  costPrice?: number;
  stock?: number;
  reorderLevel?: number;
  unit?: string;
  supplierId?: string;
  taxStatus?: string;
  isActive: boolean;
  imageUrl?: string;
  availableInPOS?: boolean;
  availableInEcommerce?: boolean;
  incomeAccountId?: string;
  expenseAccountId?: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Order {
  id: string;
  customerId: string;
  orderDate: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: OrderItem[];
  branchId?: string;
  origin?: 'ecommerce' | 'pos' | 'manual';
  projectId?: string;
  posTerminalId?: string;
  posSessionId?: string;
  deliveryNoteId?: string;
  paymentTerms?: string;
  currency?: string;
  exchangeRate?: number;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface OrderItem {
  quantity: number;
  price: number;
  productId: string;
}

// FIX: Create a new `DeliveryItem` interface without price, to be used in logistical documents like Delivery Notes and Goods Received Notes, ensuring they only contain quantity information.
export interface DeliveryItem {
  quantity: number;
  productId: string;
}


export interface Quote {
  id: string;
  customerId: string;
  quoteDate: string;
  expiryDate: string;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Expired';
  total: number;
  items: OrderItem[];
  projectId?: string;
  paymentTerms?: string;
  currency?: string;
  exchangeRate?: number;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  customerId: string;
  invoiceDate: string;
  dueDate: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Partially Paid' | 'Overdue' | 'Cancelled';
  total: number;
  items: OrderItem[];
  amountPaid?: number;
  branchId?: string;
  projectId?: string;
  posTerminalId?: string;
  posSessionId?: string;
  paymentTerms?: string;
  currency?: string;
  exchangeRate?: number;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  orderDate: string;
  expectedDeliveryDate: string;
  status: 'Draft' | 'Sent' | 'Received' | 'Cancelled';
  total: number;
  items: OrderItem[];
  projectId?: string;
  paymentTerms?: string;
  goodsReceivedNoteId?: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Bill {
  id: string;
  purchaseOrderId: string;
  supplierId: string;
  billDate: string;
  dueDate: string;
  status: 'Draft' | 'Submitted' | 'Paid' | 'Partially Paid' | 'Overdue' | 'Cancelled';
  total: number;
  items: OrderItem[];
  amountPaid?: number;
  attachmentId?: string;
  projectId?: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Payment {
  id: string;
  date: string;
  amount: number;
  documentId: string; // Invoice ID or Bill ID
  documentType: 'Invoice' | 'Bill';
  contactId: string; // Customer or Supplier ID
  paymentMethod: string;
  reference?: string;
  accountId?: string;
  posTerminalId?: string;
  posSessionId?: string;
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface DeliveryNote {
  id: string;
  orderId: string;
  deliveryDate: string;
  status: 'Draft' | 'Done' | 'Cancelled';
  // FIX: Update `DeliveryNote` to use the new `DeliveryItem` interface, removing price and total information to align with its logistical purpose.
  items: DeliveryItem[];
  customerName?: string; // for display
  companyId: string;
  // FIX: Add optional total property for display/email convenience, resolving type errors.
  total?: number;
}

export interface GoodsReceivedNote {
  id: string;
  purchaseOrderId: string;
  receivedDate: string;
  status: 'Draft' | 'Done' | 'Cancelled';
  // FIX: Update `GoodsReceivedNote` to use the new `DeliveryItem` interface, removing price information to align with its logistical purpose.
  items: DeliveryItem[];
  supplierName?: string; // for display
  companyId: string;
  // FIX: Add optional total property for display/email convenience.
  total?: number;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  payPeriod: string; // e.g. "2023-10"
  payDate: string;
  grossPay: number;
  totalDeductions: number;
  netPay: number;
  // FIX: Add 'Draft' to PayrollRecord status type to allow for saving draft payroll runs and fix related type errors.
  status: 'Pending' | 'Paid' | 'Processing' | 'Failed' | 'Draft';
  breakdown?: {
    basicSalary: number;
    allowances: number;
    housingBenefit?: number;
    carBenefit?: number;
    telephoneBenefit?: number;
    overtime?: number;
    bonus?: number;
    otherEarnings?: number;
    paye: number;
    nssf: number;
    sha: number;
    ahl: number;
    advances?: number;
    otherDeductions: number;
  };
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  customerId: string;
  startDate: string;
  endDate: string;
  status: 'Draft' | 'In Progress' | 'Done' | 'Cancelled';
  managerId: string;
  budget: number;
  companyId: string;
}

export interface Task {
  id: string;
  name: string;
  projectId: string;
  description: string;
  assigneeId: string;
  dueDate: string;
  stage: 'To Do' | 'In Progress' | 'Done' | 'Blocked';
  priority: 'Low' | 'Medium' | 'High';
  companyId: string;
}

export interface Shipment {
  id: string;
  jobFileNumber: string;
  mode: 'Air' | 'Sea' | 'Road' | 'Rail';
  type: 'Import' | 'Export';
  status: 'Draft' | 'Booked' | 'In Transit' | 'At Destination' | 'Customs Clearance' | 'Delivered' | 'Cancelled';
  originPort: string;
  destinationPort: string;
  etd: string; // Estimated Time of Departure
  eta: string; // Estimated Time of Arrival
  vesselFlightInfo?: string;
  mblAwbNumber?: string; // Master Bill of Lading / Airway Bill
  containerNumbers?: string[];
  customerId: string;
  handlerId: string; // Employee ID
  customsStatus: 'Not Started' | 'In Progress' | 'Cleared' | 'Hold';
  projectId?: string; // Link to projects module for financials
  companyId: string;
}


export interface Transaction {
  id: string;
  journalId: string;
  date: string;
  description: string;
  accountCode: string;
  debit: number;
  credit: number;
  user: string;
  createdAt: string;
  status: 'Draft' | 'Posted';
  reference?: string;
  projectId?: string;
  partnerId?: string;
  history?: {
    changedAt: string;
    user: string;
    reason: string;
    description: string;
  }[];
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

export interface Account {
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  category: string;
  balance: number;
  isActive: boolean;
  isControlAccount: boolean;
  detailType?: 'Bank' | 'Cash' | 'Credit Card' | 'Accounts Receivable' | 'Accounts Payable' | 'Other';
  // FIX: Add companyId to support multi-company functionality.
  companyId: string;
}

// FIX: Add missing exports for many types.
export type TemplateStyle = 'classic' | 'modern' | 'professional' | 'bold' | 'elegant' | 'minimal' | 'kenyan-standard';

export interface TaxRate {
    bracket: string;
    rate: number;
}

export interface VATConfig {
    standardRate: number;
    zeroRated: boolean;
    exempt: boolean;
    filingFrequency: 'Monthly' | 'Quarterly' | 'Annually';
}

export interface NSSFConfig {
    employeeRate: number;
    employerRate: number;
    tier1Limit: number;
    tier2Limit: number;
}

export interface SHAConfig {
    rate: number;
    minContribution: number;
    maxContribution: number;
    isTaxDeductible: boolean;
    deductibilityEffectiveDate: string;
}

export interface AHLConfig {
    employeeRate: number;
    employerRate: number;
    isTaxDeductible: boolean;
    deductibilityEffectiveDate: string;
}

export interface PaymentMethod {
    id: string;
    name: string;
    icon: 'Cash' | 'Card' | 'Mobile' | 'Other';
}

export interface EcommerceSettings {
    heroImage: string;
    themeColor: string;
    accentColor: string;
}

export interface AppSettings {
  company: {
    name: string;
    address: string;
    email: string;
    phone: string;
    country: string;
    taxId: string;
    logo?: string;
  };
  financial: {
    baseCurrency: string;
  };
  tax: {
    vat: VATConfig;
    corporationTax: {
      rate: number;
    };
    incomeTax: TaxRate[];
    nssf: NSSFConfig;
    sha: SHAConfig;
    ahl: AHLConfig;
  };
  subscriptions: ModuleName[];
  templates: {
    sales: TemplateStyle;
    purchases: TemplateStyle;
    payroll: TemplateStyle;
    payslips: TemplateStyle;
    employeeContracts: TemplateStyle;
    emails: TemplateStyle;
    statements: TemplateStyle;
    reports: TemplateStyle;
    goodsReceivedNote: TemplateStyle;
    deliveryNote: TemplateStyle;
    creditNote: TemplateStyle;
    debitNote: TemplateStyle;
    paymentReceipt: TemplateStyle;
    emailBody: string;
  };
  documentNumbering?: {
      journalEntryPrefix: string;
      journalEntryNextNumber: number;
  };
  purchases?: {
    defaultVendorPaymentTerms: string;
  };
  ecommerce?: EcommerceSettings;
  paymentMethods: PaymentMethod[];
  lockDates?: {
    forAllUsers: string; // ISO Date string
    forAdvisors: string; // ISO Date string
  };
}

export type Permission =
  | 'sales:read' | 'sales:create' | 'sales:update' | 'sales:delete'
  | 'purchases:read' | 'purchases:create' | 'purchases:update' | 'purchases:delete'
  | 'inventory:read' | 'inventory:create' | 'inventory:update' | 'inventory:delete' | 'inventory:adjust'
  | 'contacts:read' | 'contacts:create' | 'contacts:update' | 'contacts:delete'
  | 'accounting:read' | 'accounting:post_journals' | 'accounting:manage_coa' | 'accounting:view_reports'
  | 'settings:manage_company' | 'settings:manage_users' | 'settings:manage_roles';

export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: Permission[];
}

export interface Communication {
    id: string;
    type: 'Email' | 'Call' | 'Meeting' | 'Note';
    contactId: string;
    userId: string;
    date: string; // ISO string
    subject: string;
    notes: string;
    companyId: string;
}

export interface Lead {
    id: string;
    name: string;
    company?: string;
    email: string;
    phone: string;
    source: string;
    status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
    ownerId: string; // User ID
    createdDate: string;
    companyId: string;
}

export interface Opportunity {
    id: string;
    name: string;
    contactId: string;
    value: number;
    stage: 'Prospecting' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
    closeDate: string;
    ownerId: string; // User ID
    createdDate: string;
    companyId: string;
}

export interface Campaign {
    id: string;
    name: string;
    status: 'Planning' | 'Active' | 'Completed' | 'Cancelled';
    startDate: string;
    endDate: string;
    budget: number;
    expectedRevenue: number;
    companyId: string;
}

export interface JournalEntrySavePayload {
    date: string;
    reference?: string;
    description: string;
    status: 'Draft' | 'Posted';
    lines: {
        id?: string;
        accountCode: string;
        debit: number;
        credit: number;
        description?: string;
        partnerId?: string;
    }[];
    projectId?: string;
    reason?: string; // For audit trail on posted entries
}

export interface BankAccount {
    id: string;
    accountName: string;
    bankName: string;
    accountNumber: string;
    currency: string;
    balance: number;
    type: 'Checking' | 'Savings' | 'Credit Card' | 'Loan';
    isActive: boolean;
    companyId: string;
    glAccountCode?: string;
    suspenseAccountCode?: string;
    swiftCode?: string;
    branchName?: string;
}

export interface BankTransaction {
    id: string;
    bankAccountId: string;
    date: string;
    description: string;
    amount: number;
    type: 'Debit' | 'Credit';
    status: 'Reconciled' | 'Unreconciled' | 'Pending';
    erpTransactionId?: string; // Link to the ERP transaction
    companyId: string;
}

export interface POSTerminal {
    id: string;
    name: string;
    locationId: string;
    companyId: string;
}

export interface POSSession {
    id: string;
    posTerminalId: string;
    openingTime: string; // ISO String
    closingTime?: string; // ISO String
    openingFloat: number;
    closingFloat?: number;
    cashSales: number;
    cardSales: number;
    mobileSales: number;
    expectedCash?: number;
    cashDifference?: number;
    status: 'Open' | 'Closed';
    userId: string;
    companyId: string;
}

export interface InsurancePolicy {
    id: string;
    policyNumber: string;
    provider: string;
    type: 'Health' | 'Vehicle' | 'Property' | 'Liability' | 'Life';
    startDate: string;
    endDate: string;
    premium: number;
    coverageAmount: number;
    status: 'Active' | 'Expired' | 'Cancelled' | 'Pending';
    contactId?: string; // For employee health insurance
    assetId?: string; // For asset insurance
    companyId: string;
}

export interface InsuranceClaim {
    id: string;
    policyId: string;
    claimNumber: string;
    claimDate: string;
    description: string;
    claimedAmount: number;
    paidAmount?: number;
    status: 'Submitted' | 'In Review' | 'Approved' | 'Rejected' | 'Paid';
    companyId: string;
}

export interface LibraryItem {
    id: string;
    title: string;
    author: string;
    isbn: string;
    barcode: string;
    deweyDecimal: string;
    itemType: 'Book' | 'DVD' | 'Magazine' | 'Audiobook';
    genre: string;
    publisher: string;
    publishedDate: string;
    status: 'Available' | 'On Loan' | 'Maintenance' | 'Lost';
    totalCopies: number;
    availableCopies: number;
    location: string;
    companyId: string;
    imageUrl?: string;
    ageGroup?: string;
}

export interface Loan {
    id: string;
    itemId: string;
    memberId: string;
    checkoutDate: string;
    dueDate: string;
    returnDate?: string;
    status: 'Active' | 'Returned' | 'Overdue';
    fine?: number;
    companyId: string;
}

export interface Asset {
  id: string;
  name: string;
  assetNumber: string;
  category: 'IT Equipment' | 'Furniture' | 'Vehicles' | 'Machinery' | 'Property';
  purchaseDate: string;
  purchaseCost: number;
  status: 'In Use' | 'In Repair' | 'Disposed' | 'New';
  assignedToId?: string; // employee ID
  locationId?: string;
  depreciationMethod: 'Straight-line' | 'Declining balance';
  usefulLife: number; // in years
  salvageValue: number;
  notes?: string;
  imageUrl?: string;
  documentIds?: string[];
  companyId: string;
}