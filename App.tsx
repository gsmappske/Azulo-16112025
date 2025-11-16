import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import { Sales } from './pages/Sales';
import Inventory from './pages/Inventory';
import Contacts from './pages/Contacts';
import Accounting from './pages/Accounting';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Toast from './components/Toast';
// Platform imports for Super Admin
import PlatformLayout from './components/PlatformLayout';
import PlatformDashboard from './pages/platform/Dashboard';
import TenantManagement from './pages/platform/TenantManagement';
import SubscriptionManagement from './pages/platform/SubscriptionManagement';
// FIX: Import missing mock data modules for roles, permissions, payroll, communications, and CRM to resolve multiple 'has no exported member' errors.
import { mockAssets, mockProducts, mockOrders, mockTransactions, mockAccounts, mockContacts, mockQuotes, mockInvoices, mockPurchaseOrders, mockBills, mockPayments, mockBranches, mockLocations, mockRoles, allPermissions, mockPayrollRecords, mockCommunications, mockLeads, mockOpportunities, mockCampaigns, mockBankAccounts, mockBankTransactions, mockDocuments, mockCompanies, mockProjects, mockTasks, mockPOSTerminals, mockPOSSessions, mockShipments, mockInsurancePolicies, mockInsuranceClaims, mockSubscriptionPlans, mockDeliveryNotes, mockGoodsReceivedNotes, mockLibraryItems, mockLoans } from './data/mockData';
import Hospital from './pages/Hospital';
import PMS from './pages/PMS';
import type { Asset, Contact, Product, Order, Transaction, Account, Quote, Invoice, PurchaseOrder, Bill, AppSettings, Payment, Branch, Location, Role, Permission, PayrollRecord, Communication, Lead, Opportunity, Campaign, JournalEntrySavePayload, BankAccount, BankTransaction, DocumentUpload, Company, PaymentMethod, Project, POSTerminal, POSSession, Shipment, InsurancePolicy, InsuranceClaim, DeliveryNote, GoodsReceivedNote, LibraryItem, Loan, SubscriptionPlan } from './types';
import ChartOfAccounts from './pages/accounting/ChartOfAccounts';
import { AccountsList } from './pages/accounting/AccountsList';
import DataManagement from './pages/accounting/DataManagement';
import JournalEntries from './pages/accounting/JournalEntries';
import AuditTrail from './pages/accounting/AuditTrail';
import Reports from './pages/accounting/Reports';
import { TrialBalance } from './pages/accounting/TrialBalance';
import BalanceSheet from './pages/accounting/BalanceSheet';
import ProfitLoss from './pages/accounting/ProfitLoss';
import POS from './pages/POS';
import { Purchases } from './pages/Purchases';
import { Settings } from './pages/Settings';
import ManageChartOfAccounts from './pages/accounting/ManageChartOfAccounts';
import ManageTrialBalance from './pages/accounting/ManageTrialBalance';
import BulkDataExport from './pages/accounting/BulkDataExport';
import { VATReport } from './pages/accounting/VATReport';
// FIX: Changed import for CreditorsList from default to named to fix module export error.
import { CreditorsList } from './pages/accounting/CreditorsList';
import { DebtorsList } from './pages/accounting/DebtorsList';
import CashFlowStatement from './pages/accounting/CashFlowStatement';
import { GeneralLedger } from './pages/accounting/GeneralLedger';
import ManagementAccounts from './pages/accounting/ManagementAccounts';
import AuditedFinancialStatements from './pages/accounting/AuditedFinancialStatements';
import Payroll from './pages/Payroll';
import PayrollDashboard from './pages/payroll/Dashboard';
import PayrollEmployees from './pages/payroll/Employees';
import { PayrollRuns } from './pages/payroll/PayrollRuns';
import PayrollReports from './pages/payroll/Reports';
// FIX: Changed import for CommunicationsLog from default to named to fix module export error.
import { CommunicationsLog } from './pages/CommunicationsLog';
import AccountingOverview from './pages/accounting/Overview';
import Profile from './pages/Profile';
import CustomerStatement from './pages/accounting/CustomerStatement';
import SalesByCustomer from './pages/accounting/SalesByCustomer';
import SupplierStatement from './pages/accounting/SupplierStatement';
import PurchasesBySupplier from './pages/accounting/PurchasesBySupplier';
import CRM from './pages/CRM';
import CRMDashboard from './pages/crm/Dashboard';
import { Leads } from './pages/crm/Leads';
// FIX: Changed the import for the 'Opportunities' component from a default to a named import to resolve the "has no default export" error, aligning with the project's convention of using named exports for page components.
import { Opportunities } from './pages/crm/Opportunities';
import Campaigns from './pages/crm/Campaigns';
import { PayrollSummary } from './pages/payroll/reports/PayrollSummary';
// FIX: Module '"./pages/payroll/reports/TaxCompliance"' has no exported member 'TaxCompliance'. Changed to default import.
import TaxCompliance from './pages/payroll/reports/TaxCompliance';
import SalaryCalculator from './pages/payroll/SalaryCalculator';
import ManageJournalEntries from './pages/accounting/ManageJournalEntries';
import Banking from './pages/Banking';
import BankingOverview from './pages/banking/Overview';
import BankAccounts from './pages/banking/Accounts';
import { BankReconciliation } from './pages/banking/Reconciliation';
import Documents from './pages/Documents';
import { generateDocumentPDF } from './utils/pdfUtils';
import Ecommerce from './pages/Ecommerce';
import Projects from './pages/Projects';
import ProjectDashboard from './pages/projects/Dashboard';
import ProjectList from './pages/projects/ProjectList';
import KanbanBoard from './pages/projects/KanbanBoard';
import Storefront from './pages/Storefront';
import Logistics from './pages/Logistics';
// FIX: Changed import for Insurance from named to default to resolve module export error.
import Insurance from './pages/Insurance';
import InvoiceAnalysis from './pages/accounting/InvoiceAnalysis';
import AnalyticReport from './pages/accounting/AnalyticReport';
import UnrealizedCurrency from './pages/accounting/UnrealizedCurrency';
import DeferredExpense from './pages/accounting/DeferredExpense';
import DeferredRevenue from './pages/accounting/DeferredRevenue';
import DepreciationSchedule from './pages/accounting/DepreciationSchedule';
import DisallowedExpenses from './pages/accounting/DisallowedExpenses';
import PartnerLedger from './pages/accounting/PartnerLedger';
import Assets from './pages/Assets';
import Taxes from './pages/accounting/Taxes';
import AssetModels from './pages/assets/AssetModels';
import Library from './pages/Library';
import AccountActivity from './pages/accounting/AccountActivity';
import LockDates from './pages/accounting/LockDates';


const ProtectedRoute: React.FC<{ superAdminOnly: boolean }> = ({ superAdminOnly }) => {
  const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';
  if (!isLoggedIn) {
    return <ReactRouterDOM.Navigate to="/login" replace />;
  }
  
  const userString = sessionStorage.getItem('currentUser');
  const user: Contact | null = userString ? JSON.parse(userString) : null;
  const userIsSuperAdmin = user?.isSuperAdmin === true;

  if (superAdminOnly && !userIsSuperAdmin) {
    // Regular user trying to access admin page
    return <ReactRouterDOM.Navigate to="/dashboard" replace />;
  }

  // SuperAdmins can now access everything.
  // This removes the redirect that blocked them from regular ERP pages.
  
  return <ReactRouterDOM.Outlet />;
};

// Custom hook to manage state, without saving to localStorage.
function useStickyState<T>(defaultValue: T, key: string): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(defaultValue);

  // The auto-saving logic that persisted state to localStorage has been removed
  // as per the user's request to prevent unwanted updates or deletions.
  // The app state will now reset to the initial mock data on every page reload.

  return [value, setValue];
}

const defaultEmailBody = `Dear [Customer Name],

Thank you for your business.

Please find your document attached.

Total Amount: [Total Amount]

If you have any questions, please don't hesitate to contact us.

Best regards,
The team at [Company Name]`;

const initialSettings: AppSettings = {
  company: {
    name: 'Azulo Technologies Ltd',
    address: '123 Biashara Street, Nairobi, KE',
    email: 'contact@azulo.co.ke',
    phone: '+254 712 345 678',
    country: 'KE',
    taxId: 'P051234567X',
  },
  financial: {
    baseCurrency: 'KES',
  },
  tax: {
    vat: {
      standardRate: 16,
      zeroRated: true,
      exempt: true,
      filingFrequency: 'Monthly',
    },
    corporationTax: {
      rate: 30,
    },
    incomeTax: [
        { bracket: 'Up to KES 24,000', rate: 10 },
        { bracket: 'KES 24,001 - 32,333', rate: 25 },
        { bracket: 'Over KES 32,333', rate: 30 },
    ],
    nssf: {
      employeeRate: 6,
      employerRate: 6,
      tier1Limit: 8000,
      tier2Limit: 72000,
    },
    sha: {
      rate: 2.75,
      minContribution: 300,
      maxContribution: 5000,
      isTaxDeductible: true,
      deductibilityEffectiveDate: '2024-12-01',
    },
    ahl: {
      employeeRate: 1.5,
      employerRate: 1.5,
      isTaxDeductible: true,
      deductibilityEffectiveDate: '2024-12-01',
    }
  },
  subscriptions: ['contacts', 'documents'],
  templates: {
    sales: 'classic',
    purchases: 'classic',
    payroll: 'classic',
    payslips: 'classic',
    employeeContracts: 'classic',
    emails: 'classic',
    statements: 'classic',
    reports: 'classic',
    goodsReceivedNote: 'classic',
    deliveryNote: 'classic',
    creditNote: 'classic',
    debitNote: 'classic',
    paymentReceipt: 'classic',
    emailBody: defaultEmailBody,
  },
  purchases: {
    defaultVendorPaymentTerms: 'net30',
  },
  ecommerce: {
    heroImage: 'https://images.unsplash.com/photo-1505238680356-667803448bb6?q=80&w=2070&auto=format&fit=crop',
    themeColor: 'blue',
    accentColor: '#3b82f6',
  },
  paymentMethods: [
    { id: 'pay_cash', name: 'Cash', icon: 'Cash' },
    { id: 'pay_card', name: 'Card', icon: 'Card' },
    { id: 'pay_mobile', name: 'Mobile Money', icon: 'Mobile' },
  ],
  lockDates: {
    forAllUsers: '',
    forAdvisors: '',
  },
};

export const useGlobalSearch = () => {
    return ReactRouterDOM.useOutletContext<{ globalSearchTerm: string }>();
};

function App() {
  // Global Data State
  const [contacts, setContacts] = useStickyState<Contact[]>(mockContacts, 'erp-contacts');
  const [products, setProducts] = useStickyState<Product[]>(mockProducts, 'erp-products');
  const [orders, setOrders] = useStickyState<Order[]>(mockOrders, 'erp-orders');
  const [transactions, setTransactions] = useStickyState<Transaction[]>(mockTransactions, 'erp-transactions');
  const [accounts, setAccounts] = useStickyState<Account[]>(mockAccounts, 'erp-accounts');
  const [quotes, setQuotes] = useStickyState<Quote[]>(mockQuotes, 'erp-quotes');
  const [invoices, setInvoices] = useStickyState<Invoice[]>(mockInvoices, 'erp-invoices');
  const [purchaseOrders, setPurchaseOrders] = useStickyState<PurchaseOrder[]>(mockPurchaseOrders, 'erp-purchase-orders');
  const [bills, setBills] = useStickyState<Bill[]>(mockBills, 'erp-bills');
  const [payments, setPayments] = useStickyState<Payment[]>(mockPayments, 'erp-payments');
  const [branches, setBranches] = useStickyState<Branch[]>(mockBranches, 'erp-branches');
  const [locations, setLocations] = useStickyState<Location[]>(mockLocations, 'erp-locations');
  const [chartOfAccountsType, setChartOfAccountsType] = useStickyState<'standard' | 'custom'>('standard', 'erp-coa-type');
  const [appSettings, setAppSettings] = useStickyState<AppSettings>(initialSettings, 'erp-app-settings');
  const [payrollRecords, setPayrollRecords] = useStickyState<PayrollRecord[]>(mockPayrollRecords, 'erp-payroll-records');
  const [communications, setCommunications] = useStickyState<Communication[]>(mockCommunications, 'erp-communications');
  const [leads, setLeads] = useStickyState<Lead[]>(mockLeads, 'erp-leads');
  const [opportunities, setOpportunities] = useStickyState<Opportunity[]>(mockOpportunities, 'erp-opportunities');
  const [campaigns, setCampaigns] = useStickyState<Campaign[]>(mockCampaigns, 'erp-campaigns');
  const [bankAccounts, setBankAccounts] = useStickyState<BankAccount[]>(mockBankAccounts, 'erp-bank-accounts');
  const [bankTransactions, setBankTransactions] = useStickyState<BankTransaction[]>(mockBankTransactions, 'erp-bank-transactions');
  const [documents, setDocuments] = useStickyState<DocumentUpload[]>(mockDocuments, 'erp-documents');
  const [projects, setProjects] = useStickyState<Project[]>(mockProjects, 'erp-projects');
  const [posTerminals, setPosTerminals] = useStickyState<POSTerminal[]>(mockPOSTerminals, 'erp-pos-terminals');
  const [posSessions, setPosSessions] = useStickyState<POSSession[]>(mockPOSSessions, 'erp-pos-sessions');
  const [shipments, setShipments] = useStickyState<Shipment[]>(mockShipments, 'erp-shipments');
  const [insurancePolicies, setInsurancePolicies] = useStickyState<InsurancePolicy[]>(mockInsurancePolicies, 'erp-insurance-policies');
  const [insuranceClaims, setInsuranceClaims] = useStickyState<InsuranceClaim[]>(mockInsuranceClaims, 'erp-insurance-claims');
  const [assets, setAssets] = useStickyState<Asset[]>(mockAssets, 'erp-assets');
  const [deliveryNotes, setDeliveryNotes] = useStickyState<DeliveryNote[]>(mockDeliveryNotes, 'erp-delivery-notes');
  const [goodsReceivedNotes, setGoodsReceivedNotes] = useStickyState<GoodsReceivedNote[]>(mockGoodsReceivedNotes, 'erp-grns');
  const [libraryItems, setLibraryItems] = useStickyState<LibraryItem[]>(mockLibraryItems, 'erp-library-items');
  const [loans, setLoans] = useStickyState<Loan[]>(mockLoans, 'erp-loans');
  const [subscriptionPlans, setSubscriptionPlans] = useStickyState<SubscriptionPlan[]>(mockSubscriptionPlans, 'erp-subscription-plans');
  
  // User Management State
  const [roles, setRoles] = useStickyState<Role[]>(mockRoles, 'erp-roles');

  const [currentUser, setCurrentUser] = useState<Contact | null>(() => {
    const userString = sessionStorage.getItem('currentUser');
    return userString ? JSON.parse(userString) : null;
  });
  
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('loggedIn') === 'true' && !!sessionStorage.getItem('currentUser');
  });

  const [toast, setToast] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const body = document.body;
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, [theme]);

  // Sync subscriptions with the current user's plan
  useEffect(() => {
    if (currentUser && !currentUser.isSuperAdmin && currentUser.companyId) {
        const userCompany = mockCompanies.find(c => c.id === currentUser.companyId);
        if (userCompany && userCompany.subscriptionPlanId) {
            const plan = subscriptionPlans.find(p => p.id === userCompany.subscriptionPlanId);
            if (plan) {
                setAppSettings(prev => {
                    const sortedCurrent = [...prev.subscriptions].sort();
                    const sortedNew = [...plan.modules].sort();
                    if (JSON.stringify(sortedCurrent) !== JSON.stringify(sortedNew)) {
                       return { ...prev, subscriptions: plan.modules };
                    }
                    return prev;
                });
            }
        }
    } else if (!currentUser) {
        // When user logs out, reset subscriptions to default
        setAppSettings(prev => ({ ...prev, subscriptions: initialSettings.subscriptions }));
    }
  }, [currentUser, subscriptionPlans, setAppSettings]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    if (!appSettings.documentNumbering) {
        const journalIds = [...new Set(transactions.map(t => t.journalId))];
        const jeNumbers = journalIds
            .map(id => {
                const numericPart = id.replace(/^[A-Z-]+/, '');
                const num = parseInt(numericPart, 10);
                return isNaN(num) ? 0 : num;
            });

        const maxJeNumber = jeNumbers.length > 0 ? Math.max(...jeNumbers) : 0;
        
        setAppSettings(prev => ({
            ...prev,
            documentNumbering: {
                journalEntryPrefix: 'JE-',
                journalEntryNextNumber: maxJeNumber + 1,
            }
        }));
    }
    if (!appSettings.templates) {
        setAppSettings(prev => ({
            ...prev,
            templates: {
                sales: 'classic',
                purchases: 'classic',
                payroll: 'classic',
                payslips: 'classic',
                employeeContracts: 'classic',
                emails: 'classic',
                statements: 'classic',
                reports: 'classic',
                goodsReceivedNote: 'classic',
                deliveryNote: 'classic',
                creditNote: 'classic',
                debitNote: 'classic',
                paymentReceipt: 'classic',
                emailBody: defaultEmailBody,
            }
        }));
    } else if (!appSettings.templates.emailBody) {
        setAppSettings(prev => ({
            ...prev,
            templates: {
                ...prev.templates,
                emailBody: defaultEmailBody,
            }
        }));
    }
    if (!appSettings.purchases) {
        setAppSettings(prev => ({
            ...prev,
            purchases: {
                defaultVendorPaymentTerms: 'net30',
            }
        }));
    }
  }, []); 


  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (user: Contact) => {
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    setIsLoggedIn(true);
    setCurrentUser(user);
  };
  
  const handleLogout = () => {
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const addCommunication = (item: Omit<Communication, 'id' | 'companyId'>) => {
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setCommunications, itemWithCompany, 'COMM');
  };

  // Generic CRUD Handlers
  const handleAddItem = <T extends {id: string}>(setter: React.Dispatch<React.SetStateAction<T[]>>, item: Omit<T, 'id'>, idPrefix: string): T => {
    const newItem = { ...item, id: `${idPrefix}-${Date.now()}` } as unknown as T;
    setter(prevItems => [newItem, ...prevItems]);
    return newItem;
  };

  const handleUpdateItem = <T extends {id: string}>(setter: React.Dispatch<React.SetStateAction<T[]>>, updatedItem: T) => {
    setter(prevItems => prevItems.map(item => item.id === updatedItem.id ? updatedItem : item));
  };
  
  const handleDeleteItem = <T extends {id: string}>(setter: React.Dispatch<React.SetStateAction<T[]>>, itemId: string) => {
    setter(prevItems => prevItems.filter(item => item.id !== itemId));
  };
  
  const allData = { 
    contacts, 
    products, 
    orders, 
    transactions, 
    accounts, 
    payments,
    invoices,
    bills,
    assets,
    projects
  };
  const customerContacts = contacts.filter(c => c.type === 'Customer' || c.status === 'Lead');
  const supplierContacts = contacts.filter(c => c.type === 'Supplier');
  const employeeContacts = contacts.filter(c => c.type === 'User' || c.type === 'Employee');

  // Helper to convert blob to base64
  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string)?.split(',')[1];
        if (base64String) {
          resolve(base64String);
        } else {
          reject(new Error("Failed to convert blob to base64"));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  // Specific CRUD implementations
  const addQuote = async (item: Omit<Quote, 'id'>) => { 
    const newQuote = handleAddItem(setQuotes, item, 'Q'); 
    showToast('Quote added successfully!'); 

    if (newQuote.status !== 'Draft') {
        const customer = contacts.find(c => c.id === newQuote.customerId);
        if (customer) {
            const pdfBlob = generateDocumentPDF(newQuote, customer, products, 'Quote', 'blob', appSettings);
            if (pdfBlob instanceof Blob) {
                try {
                    const base64Data = await blobToBase64(pdfBlob);
                    const doc: Omit<DocumentUpload, 'id'> = {
                        name: `Quote-${newQuote.id}.pdf`,
                        type: 'application/pdf',
                        size: pdfBlob.size,
                        data: base64Data,
                        uploadedAt: new Date().toISOString(),
                        contactId: newQuote.customerId,
                        category: 'Other',
                        uploadedBy: currentUser?.id,
                        companyId: 'company_1',
                    };
                    const newDoc = addDocument(doc);
                    const updatedCustomer = { ...customer, documentIds: [...(customer.documentIds || []), newDoc.id] };
                    updateContact(updatedCustomer);
                    showToast(`Quote ${newQuote.id} saved to Document Management.`, 'info');
                } catch (error) {
                    console.error("Error saving quote document:", error);
                    showToast('Could not save quote to Document Management.', 'error');
                }
            }
        }
    }
  };
  const addOrder = async (item: Omit<Order, 'id'>) => { 
    const newOrder = handleAddItem(setOrders, item, 'O'); 
    showToast('Order added successfully!'); 

    if (newOrder.status !== 'Cancelled') {
        const customer = contacts.find(c => c.id === newOrder.customerId);
        if (customer) {
            const pdfBlob = generateDocumentPDF(newOrder, customer, products, 'Order', 'blob', appSettings);
            if (pdfBlob instanceof Blob) {
                try {
                    const base64Data = await blobToBase64(pdfBlob);
                    const doc: Omit<DocumentUpload, 'id'> = {
                        name: `Order-${newOrder.id}.pdf`,
                        type: 'application/pdf',
                        size: pdfBlob.size,
                        data: base64Data,
                        uploadedAt: new Date().toISOString(),
                        contactId: newOrder.customerId,
                        category: 'Other',
                        uploadedBy: currentUser?.id,
                        companyId: 'company_1',
                    };
                    const newDoc = addDocument(doc);
                    const updatedCustomer = { ...customer, documentIds: [...(customer.documentIds || []), newDoc.id] };
                    updateContact(updatedCustomer);
                    showToast(`Order ${newOrder.id} saved to Document Management.`, 'info');
                } catch (error) {
                    console.error("Error saving order document:", error);
                    showToast('Could not save order to Document Management.', 'error');
                }
            }
        }
    }
  };
  
  const addProduct = (item: Omit<Product, 'id' | 'companyId'>) => { 
    const productWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setProducts, productWithCompany, 'P'); 
    showToast('Product added successfully!'); 
  };
  const addContact = (item: Omit<Contact, 'id' | 'companyId'>) => { 
    const contactWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setContacts, contactWithCompany, 'C'); 
    showToast('Contact added successfully!'); 
  };
  const addPurchaseOrder = async (item: Omit<PurchaseOrder, 'id'>) => { 
    const newPO = handleAddItem(setPurchaseOrders, item, 'PO');
    showToast('Purchase Order added successfully!'); 

    if (newPO.status !== 'Draft') {
        const supplier = contacts.find(c => c.id === newPO.supplierId);
        if (supplier) {
            const pdfBlob = generateDocumentPDF(newPO, supplier, products, 'Purchase Order', 'blob', appSettings);
            if (pdfBlob instanceof Blob) {
                try {
                    const base64Data = await blobToBase64(pdfBlob);
                    const doc: Omit<DocumentUpload, 'id'> = {
                        name: `PO-${newPO.id}.pdf`,
                        type: 'application/pdf',
                        size: pdfBlob.size,
                        data: base64Data,
                        uploadedAt: new Date().toISOString(),
                        contactId: newPO.supplierId,
                        category: 'Other',
                        uploadedBy: currentUser?.id,
                        companyId: 'company_1',
                    };
                    const newDoc = addDocument(doc);
                    const updatedSupplier = { ...supplier, documentIds: [...(supplier.documentIds || []), newDoc.id] };
                    updateContact(updatedSupplier);
                    showToast(`Purchase Order ${newPO.id} saved to Document Management.`, 'info');
                } catch (error) {
                    console.error("Error saving PO document:", error);
                    showToast('Could not save PO to Document Management.', 'error');
                }
            }
        }
    }
  };
  const addBankAccount = (item: Omit<BankAccount, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setBankAccounts, itemWithCompany, 'BA'); 
    showToast('Bank Account added successfully!'); 
  };
  const addBankTransaction = (item: Omit<BankTransaction, 'id'>) => { handleAddItem(setBankTransactions, item, 'BT'); };
  const addDocument = (item: Omit<DocumentUpload, 'id' | 'companyId'>): DocumentUpload => {
    const itemWithCompany = { ...item, companyId: 'company_1' };
    const newDoc = handleAddItem(setDocuments, itemWithCompany, 'DOC');
    showToast('Document uploaded successfully!');
    return newDoc as unknown as DocumentUpload;
  };

  const deleteDocument = (id: string) => {
    handleDeleteItem(setDocuments, id);
    showToast('Document deleted.', 'info');
  };

  const updateDocument = (item: DocumentUpload) => {
    handleUpdateItem(setDocuments, item);
    showToast('Document updated.', 'info');
  };
  
  const addLead = (item: Omit<Lead, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setLeads, itemWithCompany, 'LEAD'); 
    showToast('Lead added successfully!'); 
  };
  const updateLead = (item: Lead) => { handleUpdateItem(setLeads, item); showToast('Lead updated successfully!'); };
  const deleteLead = (id: string) => { handleDeleteItem(setLeads, id); showToast('Lead deleted.', 'info'); };
  const addOpportunity = (item: Omit<Opportunity, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setOpportunities, itemWithCompany, 'OPP'); 
    showToast('Opportunity added successfully!'); 
  };
  const updateOpportunity = (item: Opportunity) => { handleUpdateItem(setOpportunities, item); showToast('Opportunity updated successfully!'); };
  const deleteOpportunity = (id: string) => { handleDeleteItem(setOpportunities, id); showToast('Opportunity deleted.', 'info'); };
  const convertLead = (lead: Lead) => {
      updateLead({ ...lead, status: 'Qualified' });
      const newOpp: Omit<Opportunity, 'id' | 'companyId'> = {
          name: `${lead.company || lead.name} Opportunity`,
          contactId: '', // In a real app, we'd create/find a contact
          value: 0,
          stage: 'Prospecting',
          closeDate: new Date(Date.now() + 30 * 864e5).toISOString().split('T')[0],
          ownerId: lead.ownerId,
          createdDate: new Date().toISOString().split('T')[0],
      };
      addOpportunity(newOpp);
      showToast('Lead converted to Qualified and new Opportunity created!', 'success');
  };
  const addCampaign = (item: Omit<Campaign, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setCampaigns, itemWithCompany, 'CAMP'); 
    showToast('Campaign added successfully!'); 
  };
  const updateCampaign = (item: Campaign) => { handleUpdateItem(setCampaigns, item); showToast('Campaign updated successfully!'); };
  const deleteCampaign = (id: string) => { handleDeleteItem(setCampaigns, id); showToast('Campaign deleted.', 'info'); };

  const addPosSession = (item: Omit<POSSession, 'id'|'companyId'>) => {
    const sessionWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setPosSessions, sessionWithCompany, 'SESS');
  };

  const updatePosSession = (item: POSSession) => {
    handleUpdateItem(setPosSessions, item);
  };

  const addShipment = (item: Omit<Shipment, 'id' | 'companyId'>) => {
    const shipmentWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setShipments, shipmentWithCompany, 'SHP');
    showToast('Shipment added successfully!');
  };
  const updateShipment = (item: Shipment) => { handleUpdateItem(setShipments, item); showToast('Shipment updated successfully!'); };
  const deleteShipment = (id: string) => { handleDeleteItem(setShipments, id); showToast('Shipment deleted.', 'info'); };

  const addInsurancePolicy = (item: Omit<InsurancePolicy, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setInsurancePolicies, itemWithCompany, 'IPOL'); 
    showToast('Policy added successfully!'); 
  };
  const updateInsurancePolicy = (item: InsurancePolicy) => { handleUpdateItem(setInsurancePolicies, item); showToast('Policy updated successfully!'); };
  const deleteInsurancePolicy = (id: string) => { handleDeleteItem(setInsurancePolicies, id); showToast('Policy deleted.', 'info'); };

  const addInsuranceClaim = (item: Omit<InsuranceClaim, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setInsuranceClaims, itemWithCompany, 'ICLM'); 
    showToast('Claim added successfully!'); 
  };
  const updateInsuranceClaim = (item: InsuranceClaim) => { handleUpdateItem(setInsuranceClaims, item); showToast('Claim updated successfully!'); };
  const deleteInsuranceClaim = (id: string) => { handleDeleteItem(setInsuranceClaims, id); showToast('Claim deleted.', 'info'); };
  const addAsset = (item: Omit<Asset, 'id' | 'companyId'>) => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setAssets, itemWithCompany, 'ASSET'); 
    showToast('Asset added successfully!'); 
  };
  const updateAsset = (item: Asset) => { handleUpdateItem(setAssets, item); showToast('Asset updated successfully!'); };
  const deleteAsset = (id: string) => { handleDeleteItem(setAssets, id); showToast('Asset deleted.', 'info'); };

  const addDeliveryNote = (item: Omit<DeliveryNote, 'id' | 'companyId'>): DeliveryNote => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    const newDN = handleAddItem(setDeliveryNotes, itemWithCompany, 'DN');
    showToast('Delivery Note created successfully!');
    return newDN as unknown as DeliveryNote;
  };
  const updateDeliveryNote = (item: DeliveryNote) => { handleUpdateItem(setDeliveryNotes, item); showToast('Delivery Note updated!'); };
  
  const addGoodsReceivedNote = (item: Omit<GoodsReceivedNote, 'id' | 'companyId'>): GoodsReceivedNote => { 
    const itemWithCompany = { ...item, companyId: 'company_1' };
    const newGRN = handleAddItem(setGoodsReceivedNotes, itemWithCompany, 'GRN'); 
    showToast('Goods Received Note created successfully!');
    return newGRN as unknown as GoodsReceivedNote;
  };
  const updateGoodsReceivedNote = (item: GoodsReceivedNote) => { handleUpdateItem(setGoodsReceivedNotes, item); showToast('GRN updated!'); };

  const addPayment = (item: Omit<Payment, 'id'>) => {
    const newPayment = handleAddItem(setPayments, item, 'PAY');

    const cashAccountCode = item.accountId || (item.paymentMethod === 'Cash' ? '1020' : '1010');

    if (item.documentType === 'Invoice') {
        // Find the invoice to determine if an order update is needed
        const invoiceToUpdate = invoices.find(inv => inv.id === item.documentId);
        if (invoiceToUpdate) {
            const newAmountPaid = (invoiceToUpdate.amountPaid || 0) + item.amount;
            let newStatus: Invoice['status'] = invoiceToUpdate.status;
            if (newAmountPaid >= invoiceToUpdate.total) {
                newStatus = 'Paid';
            } else if (newAmountPaid > 0) {
                newStatus = 'Partially Paid';
            }
            
            // If the status is changing to a paid state, update the corresponding order
            if ((newStatus === 'Paid' || newStatus === 'Partially Paid') && invoiceToUpdate.orderId) {
                setOrders(prevOrders => prevOrders.map(order => {
                    if (order.id === invoiceToUpdate.orderId && order.status === 'Pending') {
                        showToast(`Order ${order.id} status automatically updated to Shipped.`, 'info');
                        return { ...order, status: 'Shipped' };
                    }
                    return order;
                }));
            }
        }

      setInvoices(prevInvoices => 
        prevInvoices.map(inv => {
          if (inv.id === item.documentId) {
            const newAmountPaid = (inv.amountPaid || 0) + item.amount;
            let newStatus: Invoice['status'] = inv.status;
            if (newAmountPaid >= inv.total) {
              newStatus = 'Paid';
            } else if (newAmountPaid > 0) {
              newStatus = 'Partially Paid';
            }
            return { ...inv, amountPaid: newAmountPaid, status: newStatus };
          }
          return inv;
        })
      );

      const arAccount = accounts.find(a => a.companyId === 'company_1' && a.detailType === 'Accounts Receivable');
      const arAccountCode = arAccount?.code || '1200'; // fallback
      
      const customer = contacts.find(c => c.id === item.contactId);
      const journalEntry: JournalEntrySavePayload = {
          date: item.date,
          reference: newPayment.id,
          description: `Payment from ${customer?.name || 'customer'} for Invoice ${item.documentId}`,
          status: 'Posted',
          lines: [
              { accountCode: cashAccountCode, debit: item.amount, credit: 0, description: `Received payment for invoice ${item.documentId}` },
              { accountCode: arAccountCode, debit: 0, credit: item.amount, description: `Clear receivable for invoice ${item.documentId}` }
          ]
      };
      addJournalEntry(journalEntry);
      showToast('Payment recorded and journal entry created!', 'success');

    } else if (item.documentType === 'Bill') {
      setBills(prevBills => 
        prevBills.map(bill => {
          if (bill.id === item.documentId) {
            const newAmountPaid = (bill.amountPaid || 0) + item.amount;
            let newStatus: Bill['status'] = bill.status;
            if (newAmountPaid >= bill.total) {
              newStatus = 'Paid';
            } else if (newAmountPaid > 0) {
              newStatus = 'Partially Paid';
            }
            return { ...bill, amountPaid: newAmountPaid, status: newStatus };
          }
          return bill;
        })
      );

      const apAccount = accounts.find(a => a.companyId === 'company_1' && a.detailType === 'Accounts Payable');
      const apAccountCode = apAccount?.code || '2000'; // fallback
      const supplier = contacts.find(c => c.id === item.contactId);
      const journalEntry: JournalEntrySavePayload = {
          date: item.date,
          reference: newPayment.id,
          description: `Payment to ${supplier?.name || 'supplier'} for Bill ${item.documentId}`,
          status: 'Posted',
          lines: [
              { accountCode: apAccountCode, debit: item.amount, credit: 0, description: `Clear payable for bill ${item.documentId}` },
              { accountCode: cashAccountCode, debit: 0, credit: item.amount, description: `Paid bill ${item.documentId}` }
          ]
      };
      addJournalEntry(journalEntry);
      showToast('Payment recorded and journal entry created!', 'success');
    }
  };
  
    const addLibraryItem = (item: Omit<LibraryItem, 'id' | 'companyId'>) => {
        const itemWithCompany = { ...item, companyId: 'company_1' };
        handleAddItem(setLibraryItems, itemWithCompany, 'LIB');
        showToast('Library item added successfully!');
    };
    
    const handleCheckoutItem = (memberId: string, itemId: string) => {
        if (!memberId || !itemId) {
            showToast('Please select a member and an item.', 'error');
            return;
        }
        
        // FIX: Add missing 'companyId' to the 'newLoan' object and update its type to 'Omit<Loan, "id">' to align with the 'Loan' type definition and fix the type error in the handleAddItem call.
        const newLoan: Omit<Loan, 'id'> = {
            itemId,
            memberId,
            checkoutDate: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 14 * 864e5).toISOString().split('T')[0], // 14-day loan period
            status: 'Active',
            companyId: 'company_1',
        };
        handleAddItem(setLoans, newLoan, 'LOAN');
        
        setLibraryItems(prevItems => prevItems.map(item =>
            item.id === itemId ? { ...item, status: 'On Loan', availableCopies: item.availableCopies - 1 } : item
        ));
        
        showToast('Item checked out successfully!', 'success');
    };

    const handleCheckinItem = (itemId: string) => {
        if (!itemId) {
            showToast('Please select an item to check in.', 'error');
            return;
        }

        setLoans(prevLoans => prevLoans.map(loan =>
            loan.itemId === itemId && (loan.status === 'Active' || loan.status === 'Overdue')
                ? { ...loan, status: 'Returned', returnDate: new Date().toISOString().split('T')[0] }
                : loan
        ));

        setLibraryItems(prevItems => prevItems.map(item =>
            item.id === itemId ? { ...item, status: 'Available', availableCopies: item.availableCopies + 1 } : item
        ));
        
        showToast('Item checked in successfully!', 'success');
    };

  const updateQuote = async (item: Quote) => { handleUpdateItem(setQuotes, item); showToast('Quote updated successfully!'); };
  const updateOrder = async (item: Order) => { handleUpdateItem(setOrders, item); showToast('Order updated successfully!'); };
  const updateInvoice = async (item: Invoice) => { handleUpdateItem(setInvoices, item); showToast('Invoice updated successfully!'); };
  const updatePurchaseOrder = async (item: PurchaseOrder) => { handleUpdateItem(setPurchaseOrders, item); showToast('Purchase Order updated successfully!'); };
  const updateBill = async (item: Bill) => { handleUpdateItem(setBills, item); showToast('Bill updated successfully!'); };
  const updateProduct = (item: Product) => { handleUpdateItem(setProducts, item); showToast('Product updated successfully!'); };
  const updateContact = (item: Contact) => { handleUpdateItem(setContacts, item); showToast('Contact updated successfully!'); };
  const updateBankAccount = (item: BankAccount) => { handleUpdateItem(setBankAccounts, item); showToast('Bank Account updated successfully!'); };
  const updateSubscriptionPlan = (updatedPlan: SubscriptionPlan) => {
    handleUpdateItem(setSubscriptionPlans, updatedPlan);
    showToast(`Plan "${updatedPlan.name}" updated successfully!`);
  };
  
  const deleteQuote = (id: string) => { handleDeleteItem(setQuotes, id); showToast('Quote deleted.', 'info'); };
  const deleteOrder = (id: string) => { handleDeleteItem(setOrders, id); showToast('Order deleted.', 'info'); };
  const deleteInvoice = (id: string) => { handleDeleteItem(setInvoices, id); showToast('Invoice deleted.', 'info'); };
  const deleteProduct = (id: string) => { handleDeleteItem(setProducts, id); showToast('Product deleted.', 'info'); };
  const deleteContact = (id: string) => { handleDeleteItem(setContacts, id); showToast('Contact deleted.', 'info'); };
  const deletePurchaseOrder = (id: string) => { handleDeleteItem(setPurchaseOrders, id); showToast('Purchase Order deleted.', 'info'); };
  const deleteBill = (id: string) => { handleDeleteItem(setBills, id); showToast('Bill deleted.', 'info'); };
  const deleteBankAccount = (id: string) => { handleDeleteItem(setBankAccounts, id); showToast('Bank Account deleted.', 'info'); };
  
  const handleBulkDeleteContacts = (ids: Set<string>) => {
    setContacts(prev => prev.filter(c => !ids.has(c.id)));
    showToast(`${ids.size} contacts deleted.`, 'info');
  };
  
  const handleBulkUpdateContacts = (ids: Set<string>, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(c => ids.has(c.id) ? { ...c, ...updates } : c));
    showToast(`${ids.size} contacts updated.`, 'success');
  };

  // Chart of Accounts Handlers
  const addAccount = (item: Omit<Account, 'balance'>): boolean => {
    if (!item.code || !item.code.trim()) {
        showToast('Account code is mandatory.', 'error');
        return false;
    }
    if (!/^\d+$/.test(item.code)) {
        showToast('Account code must be numeric.', 'error');
        return false;
    }
    if (accounts.some(acc => acc.code === item.code)) {
        showToast(`Account code ${item.code} already exists.`, 'error');
        return false;
    }
    const newAccount: Account = { ...item, balance: 0 };
    setAccounts(prev => [...prev, newAccount].sort((a, b) => a.code.localeCompare(b.code)));
    showToast('Account added successfully!');
    return true;
  };

  const updateAccount = (updatedItem: Account): boolean => {
    setAccounts(prev => prev.map(item => item.code === updatedItem.code ? updatedItem : item));
    showToast('Account updated successfully!');
    return true;
  };
  
  const toggleAccountStatus = (accountCode: string) => {
    setAccounts(prev => prev.map(item =>
      item.code === accountCode ? { ...item, isActive: !item.isActive } : item
    ));
    showToast('Account status updated.');
  };

  // Journal Entry Handlers
  const addJournalEntry = (entry: JournalEntrySavePayload) => {
    const nextNumber = appSettings.documentNumbering?.journalEntryNextNumber || (transactions.length + 1);
    const prefix = appSettings.documentNumbering?.journalEntryPrefix || 'JE-';
    
    const paddedNumber = String(nextNumber).padStart(3, '0');
    const journalId = `${prefix}${paddedNumber}`;

    const newTransactions: Transaction[] = entry.lines.map(line => ({
      id: `T-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      journalId,
      date: entry.date,
      reference: entry.reference || '',
      description: line.description || entry.description,
      accountCode: line.accountCode,
      debit: line.debit,
      credit: line.credit,
      status: entry.status,
      user: 'Admin User',
      createdAt: new Date().toISOString(),
      projectId: entry.projectId,
      partnerId: line.partnerId,
      companyId: 'company_1',
    }));

    setTransactions(prev => [...newTransactions, ...prev]);

    if (appSettings.documentNumbering) {
        setAppSettings(prev => ({
            ...prev,
            documentNumbering: {
                ...prev.documentNumbering!,
                journalEntryNextNumber: nextNumber + 1,
            }
        }));
    }
    
    showToast(`Journal Entry ${journalId} added successfully!`, 'success');
  };
  
  const addInvoice = async (item: Omit<Invoice, 'id'>) => {
      const newInvoice = handleAddItem(setInvoices, item, 'INV');
      showToast('Invoice added successfully!');

      if (newInvoice.status !== 'Draft' && newInvoice.status !== 'Cancelled') {
          const customer = contacts.find(c => c.id === newInvoice.customerId);
          if (customer) {
              const pdfBlob = generateDocumentPDF(newInvoice, customer, products, 'Invoice', 'blob', appSettings);

              if (pdfBlob instanceof Blob) {
                  try {
                      const base64Data = await blobToBase64(pdfBlob);
                      const doc: Omit<DocumentUpload, 'id'> = {
                          name: `Invoice-${newInvoice.id}.pdf`,
                          type: 'application/pdf',
                          size: pdfBlob.size,
                          data: base64Data,
                          uploadedAt: new Date().toISOString(),
                          contactId: newInvoice.customerId,
                          category: 'Invoice',
                          uploadedBy: currentUser?.id,
                          companyId: 'company_1',
                      };
                      const newDoc = addDocument(doc);
                      const updatedCustomer = { ...customer, documentIds: [...(customer.documentIds || []), newDoc.id] };
                      updateContact(updatedCustomer);
                      showToast(`Invoice ${newInvoice.id} saved to Document Management.`, 'info');
                  } catch (error) {
                      console.error("Error saving document:", error);
                      showToast('Could not save document to Document Management.', 'error');
                  }
              }
          }
      }
      
      if (newInvoice.status === 'Sent' || newInvoice.status === 'Paid' || newInvoice.status === 'Partially Paid') {
          const customer = contacts.find(c => c.id === newInvoice.customerId);
          
          const subtotal = newInvoice.items.reduce((sum, line) => sum + (line.quantity * line.price), 0);
          const taxAmount = newInvoice.total - subtotal;

          const arAccount = accounts.find(a => a.companyId === 'company_1' && a.detailType === 'Accounts Receivable');
          const arAccountCode = arAccount?.code || '1200'; // fallback
          
          const journalEntry: JournalEntrySavePayload = {
              date: newInvoice.invoiceDate,
              reference: newInvoice.id,
              description: `Sales Invoice to ${customer?.name || 'customer'}`,
              status: 'Posted',
              projectId: newInvoice.projectId,
              lines: [
                  { accountCode: arAccountCode, debit: newInvoice.total, credit: 0, description: `Invoice ${newInvoice.id}` },
                  { accountCode: '4000', debit: 0, credit: subtotal, description: 'Sales of goods/services' }
              ]
          };

          if (taxAmount > 0) {
              journalEntry.lines.push({ accountCode: '2200', debit: 0, credit: taxAmount, description: 'VAT on sales' });
          }
          
          addJournalEntry(journalEntry);
          showToast('Corresponding journal entry created.', 'info');
      }
  };

  const addBill = async (item: Omit<Bill, 'id' | 'companyId'>) => {
      const billDataWithCompany = { ...item, companyId: 'company_1' };
      // FIX: Explicitly cast the return type of handleAddItem to Bill to fix type inference issues.
      const newBill = handleAddItem(setBills, billDataWithCompany, 'B') as Bill;
      showToast('Bill added successfully!');

      if (newBill.status !== 'Draft' && newBill.status !== 'Cancelled') {
          const supplier = contacts.find(c => c.id === newBill.supplierId);
          if (supplier) {
              const pdfBlob = generateDocumentPDF(newBill, supplier, products, 'Bill', 'blob', appSettings);
              if (pdfBlob instanceof Blob) {
                  try {
                      const base64Data = await blobToBase64(pdfBlob);
                      const doc: Omit<DocumentUpload, 'id'> = {
                          name: `Bill-${newBill.id}.pdf`,
                          type: 'application/pdf',
                          size: pdfBlob.size,
                          data: base64Data,
                          uploadedAt: new Date().toISOString(),
                          contactId: newBill.supplierId,
                          category: 'Receipt',
                          uploadedBy: currentUser?.id,
                          companyId: 'company_1',
                      };
                      const newDoc = addDocument(doc);
                      const updatedSupplier = { ...supplier, documentIds: [...(supplier.documentIds || []), newDoc.id] };
                      updateContact(updatedSupplier);
                      showToast(`Bill ${newBill.id} saved to Document Management.`, 'info');
                  } catch (error) {
                      console.error("Error saving bill document:", error);
                      showToast('Could not save bill to Document Management.', 'error');
                  }
              }
          }
      }

      if (newBill.status === 'Submitted' || newBill.status === 'Paid' || newBill.status === 'Partially Paid') {
          const supplier = contacts.find(c => c.id === newBill.supplierId);
          
          const subtotal = newBill.items.reduce((sum, line) => sum + (line.quantity * line.price), 0);
          const taxAmount = newBill.total - subtotal;

          const apAccount = accounts.find(a => a.companyId === 'company_1' && a.detailType === 'Accounts Payable');
          const apAccountCode = apAccount?.code || '2000'; // fallback

          const journalEntry: JournalEntrySavePayload = {
              date: newBill.billDate,
              reference: newBill.id,
              description: `Bill from ${supplier?.name || 'supplier'}`,
              status: 'Posted',
              projectId: newBill.projectId,
              lines: [
                  { accountCode: apAccountCode, debit: 0, credit: newBill.total, description: `Bill ${newBill.id}` }
              ]
          };

          const inventoryValue = newBill.items.reduce((sum, line) => {
              const product = products.find(p => p.id === line.productId);
              if (product && (product.type === 'Product' || product.type === 'Digital')) {
                  return sum + (line.quantity * line.price);
              }
              return sum;
          }, 0);

          const serviceValue = subtotal - inventoryValue;

          if (inventoryValue > 0) {
              journalEntry.lines.push({ accountCode: '1300', debit: inventoryValue, credit: 0, description: 'Inventory from bill' });
          }
          
          if (serviceValue > 0) {
              journalEntry.lines.push({ accountCode: '6050', debit: serviceValue, credit: 0, description: 'Services from bill' });
          }

          if (taxAmount > 0) {
              journalEntry.lines.push({ accountCode: '2200', debit: taxAmount, credit: 0, description: 'Input VAT on purchases' });
          }

          addJournalEntry(journalEntry);
          showToast('Corresponding journal entry for bill created.', 'info');
      }
  };

  const updateJournalEntry = (journalId: string, entry: JournalEntrySavePayload) => {
    setTransactions(previousTransactions => {
        const otherTransactions = previousTransactions.filter(
            tx => tx.journalId !== journalId
        );

        const updatedJournalTransactions = entry.lines.map(line => {
            const originalTx = line.id && !line.id.startsWith('temp-')
                ? previousTransactions.find(tx => tx.id === line.id)
                : undefined;

            const isPostedUpdate = entry.status === 'Posted';

            const newTx: Transaction = {
                id: originalTx?.id || `T-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                journalId,
                date: entry.date,
                reference: entry.reference || '',
                description: line.description || entry.description,
                accountCode: line.accountCode,
                debit: line.debit,
                credit: line.credit,
                status: entry.status,
                user: 'Admin User',
                createdAt: originalTx?.createdAt || new Date().toISOString(),
                projectId: entry.projectId,
                partnerId: line.partnerId,
                companyId: 'company_1',
                history: originalTx
                    ? [
                          ...(originalTx.history || []),
                          {
                              changedAt: new Date().toISOString(),
                              user: 'Admin User',
                              reason: isPostedUpdate ? (entry.reason || 'Posted entry updated') : 'Draft updated',
                              description: 'Journal entry line was modified by user.',
                          },
                      ]
                    : undefined,
            };
            return newTx;
        });

        return [...otherTransactions, ...updatedJournalTransactions];
    });

    showToast(`Journal Entry ${journalId} updated successfully!`, 'success');
  };


  const deleteJournalEntry = (journalId: string) => {
    const isPosted = transactions.some(tx => tx.journalId === journalId && tx.status === 'Posted');
    if (isPosted) {
        showToast('Posted journal entries cannot be deleted.', 'error');
        return;
    }
      
    if (window.confirm(`Are you sure you want to delete Journal Entry ${journalId}?`)) {
        setTransactions(prev => prev.filter(tx => tx.journalId !== journalId));
        showToast(`Journal Entry ${journalId} deleted.`, 'info');
    }
  };
  
  // User Handlers
  const inviteUser = (email: string, roleId: string) => {
      if (contacts.some(c => c.email.toLowerCase() === email.toLowerCase())) {
          showToast('A user with this email already exists.', 'error');
          return;
      }
      const newContact: Omit<Contact, 'id' | 'companyId'> = {
          name: email.split('@')[0],
          email: email,
          phone: '',
          roleId: roleId,
          type: 'User',
          status: 'Invited',
          category: 'Individual',
          registeredDate: new Date().toISOString().split('T')[0],
      };
      addContact(newContact);
      showToast(`Invitation sent to ${email}.`, 'success');
  };

  const deleteEmployee = (contactId: string) => {
      const employeeCount = contacts.filter(c => c.type === 'User' || c.type === 'Employee').length;
      if (employeeCount <= 1) {
          showToast('You cannot delete the last user.', 'error');
          return;
      }
      if (window.confirm('Are you sure you want to delete this user?')) {
        deleteContact(contactId);
      }
  };
  
  const updateRole = (updatedRole: Role) => {
      setRoles(prev => prev.map(r => r.id === updatedRole.id ? updatedRole : r));
      showToast(`Role "${updatedRole.name}" updated successfully.`, 'success');
  };

  const addRole = (newRoleData: Omit<Role, 'id'>) => {
    const newRole: Role = {
        ...newRoleData,
        id: `role_${Date.now()}`,
    };
    setRoles(prev => [newRole, ...prev].sort((a, b) => a.name.localeCompare(b.name)));
    showToast(`Role "${newRole.name}" created successfully.`, 'success');
  };
  
  const addProject = (item: Omit<Project, 'id' | 'companyId'>) => { 
    const projectWithCompany = { ...item, companyId: 'company_1' };
    handleAddItem(setProjects, projectWithCompany, 'PROJ'); 
    showToast('Project added successfully!'); 
  };


  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <ReactRouterDOM.HashRouter>
        <ReactRouterDOM.Routes>
          <ReactRouterDOM.Route path="/" element={
            !isLoggedIn ? <Landing isLoggedIn={isLoggedIn} /> :
            (currentUser?.isSuperAdmin ? <ReactRouterDOM.Navigate to="/platform/dashboard" /> : <ReactRouterDOM.Navigate to="/dashboard" />)
          } />
          <ReactRouterDOM.Route path="/login" element={
            isLoggedIn ?
            (currentUser?.isSuperAdmin ? <ReactRouterDOM.Navigate to="/platform/dashboard" /> : <ReactRouterDOM.Navigate to="/dashboard" />) :
            <Login onLogin={handleLogin} contacts={contacts} />
          } />
          <ReactRouterDOM.Route path="/store/*" element={<Storefront products={products} customers={customerContacts} addOrder={addOrder} addContact={addContact} settings={appSettings} showToast={showToast} isLoggedIn={isLoggedIn} onLogout={handleLogout} />} />
          
          {/* Super Admin Routes */}
          <ReactRouterDOM.Route element={<ProtectedRoute superAdminOnly={true} />}>
            <ReactRouterDOM.Route element={<PlatformLayout onLogout={handleLogout}> <ReactRouterDOM.Outlet /> </PlatformLayout>}>
              <ReactRouterDOM.Route path="/platform/dashboard" element={<PlatformDashboard companies={mockCompanies} users={mockContacts} />} />
              <ReactRouterDOM.Route path="/platform/tenants" element={<TenantManagement companies={mockCompanies} users={mockContacts} plans={mockSubscriptionPlans} />} />
              <ReactRouterDOM.Route path="/platform/subscriptions" element={<SubscriptionManagement plans={subscriptionPlans} updatePlan={updateSubscriptionPlan} />} />
            </ReactRouterDOM.Route>
          </ReactRouterDOM.Route>

          {/* Regular User Routes */}
          <ReactRouterDOM.Route element={<ProtectedRoute superAdminOnly={false} />}>
              <ReactRouterDOM.Route element={<Layout 
                  allData={allData} 
                  onLogout={handleLogout} 
                  globalSearchTerm={globalSearchTerm}
                  setGlobalSearchTerm={setGlobalSearchTerm}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  onDesktopToggle={() => {}}
                  subscriptions={appSettings.subscriptions || []}
                  currentUser={currentUser}
              />}>
                  <ReactRouterDOM.Route path="/dashboard" element={<Dashboard 
                    data={{...allData, customers: customerContacts, transactions, accounts}} 
                    settings={appSettings} 
                    currentUser={currentUser}
                    subscriptionPlans={subscriptionPlans}
                    companies={mockCompanies}
                  />} />
                  <ReactRouterDOM.Route 
                  path="/sales" 
                  element={<Sales 
                      orders={orders} 
                      customers={customerContacts} 
                      products={products} 
                      quotes={quotes} 
                      invoices={invoices}
                      payments={payments}
                      deliveryNotes={deliveryNotes}
                      addQuote={addQuote}
                      addOrder={addOrder}
                      addInvoice={addInvoice}
                      addDeliveryNote={addDeliveryNote}
                      deleteQuote={deleteQuote}
                      deleteOrder={deleteOrder}
                      deleteInvoice={deleteInvoice}
                      updateQuote={updateQuote}
                      updateOrder={updateOrder}
                      updateInvoice={updateInvoice}
                      updateDeliveryNote={updateDeliveryNote}
                      addPayment={addPayment}
                      addContact={addContact}
                      contacts={contacts}
                      settings={appSettings}
                      accounts={accounts}
                      transactions={transactions}
                      documents={documents}
                      addDocument={addDocument}
                      deleteDocument={deleteDocument}
                      addProduct={addProduct}
                      showToast={showToast}
                      projects={projects}
                      updateProduct={updateProduct}
                      addCommunication={addCommunication}
                      currentUser={currentUser}
                      addProject={addProject}
                  />} 
                  />
                  <ReactRouterDOM.Route path="/pos" element={<POS products={products} customers={customerContacts} posTerminals={posTerminals} posSessions={posSessions} addPosSession={addPosSession} updatePosSession={updatePosSession} addOrder={addOrder} addInvoice={addInvoice} addPayment={addPayment} settings={appSettings} showToast={showToast} payments={payments} />} />
                  <ReactRouterDOM.Route 
                  path="/purchases" 
                  element={<Purchases 
                      purchaseOrders={purchaseOrders} 
                      bills={bills}
                      suppliers={supplierContacts} 
                      products={products} 
                      payments={payments}
                      goodsReceivedNotes={goodsReceivedNotes}
                      addPurchaseOrder={addPurchaseOrder}
                      deletePurchaseOrder={deletePurchaseOrder}
                      addBill={addBill}
                      deleteBill={deleteBill}
                      addPayment={addPayment}
                      addGoodsReceivedNote={addGoodsReceivedNote}
                      updatePurchaseOrder={updatePurchaseOrder}
                      updateBill={updateBill}
                      updateGoodsReceivedNote={updateGoodsReceivedNote}
                      addContact={addContact}
                      contacts={contacts}
                      settings={appSettings}
                      accounts={accounts}
                      transactions={transactions}
                      documents={documents}
                      addDocument={addDocument}
                      deleteDocument={deleteDocument}
                      addProduct={addProduct}
                      showToast={showToast}
                      projects={projects}
                      updateProduct={updateProduct}
                      addCommunication={addCommunication}
                      currentUser={currentUser}
                      addProject={addProject}
                  />} 
                  />
                  <ReactRouterDOM.Route 
                  path="/inventory" 
                  element={<Inventory 
                      products={products} 
                      suppliers={supplierContacts} 
                      addProduct={addProduct} 
                      updateProduct={updateProduct}
                      deleteProduct={deleteProduct}
                      showToast={showToast}
                      accounts={accounts}
                      orders={orders}
                  />} 
                  />
                  <ReactRouterDOM.Route 
                  path="/contacts" 
                  element={<Contacts 
                      contacts={contacts}
                      addContact={addContact}
                      updateContact={updateContact}
                      deleteContact={deleteContact}
                      bulkDelete={handleBulkDeleteContacts}
                      bulkUpdate={handleBulkUpdateContacts}
                      showToast={showToast}
                      documents={documents}
                      addDocument={addDocument}
                      deleteDocument={deleteDocument}
                  />} 
                  />
                  <ReactRouterDOM.Route path="/projects" element={<Projects />}>
                      <ReactRouterDOM.Route index element={<ProjectDashboard projects={projects} tasks={mockTasks} />} />
                      <ReactRouterDOM.Route path="dashboard" element={<ProjectDashboard projects={projects} tasks={mockTasks} />} />
                      <ReactRouterDOM.Route path="list" element={<ProjectList projects={projects} customers={customerContacts} users={employeeContacts} addProject={addProject} />} />
                      <ReactRouterDOM.Route path="kanban" element={<KanbanBoard tasks={mockTasks} projects={projects} users={employeeContacts} />} />
                  </ReactRouterDOM.Route>

                  <ReactRouterDOM.Route path="/crm" element={<CRM />}>
                      <ReactRouterDOM.Route index element={<CRMDashboard leads={leads} opportunities={opportunities} />} />
                      <ReactRouterDOM.Route path="dashboard" element={<CRMDashboard leads={leads} opportunities={opportunities} />} />
                      <ReactRouterDOM.Route path="leads" element={<Leads leads={leads} users={employeeContacts} addLead={addLead} updateLead={updateLead} deleteLead={deleteLead} convertLead={convertLead} />} />
                      <ReactRouterDOM.Route path="opportunities" element={<Opportunities opportunities={opportunities} users={employeeContacts} contacts={customerContacts} addOpportunity={addOpportunity} updateOpportunity={updateOpportunity} deleteOpportunity={deleteOpportunity} />} />
                      <ReactRouterDOM.Route path="campaigns" element={<Campaigns campaigns={campaigns} addCampaign={addCampaign} updateCampaign={updateCampaign} deleteCampaign={deleteCampaign} />} />
                  </ReactRouterDOM.Route>

                  <ReactRouterDOM.Route path="/ecommerce" element={<Ecommerce orders={orders} products={products} customers={customerContacts} settings={appSettings} />} />

                  <ReactRouterDOM.Route path="/logistics" element={<Logistics 
                      shipments={shipments} 
                      addShipment={addShipment} 
                      updateShipment={updateShipment}
                      deleteShipment={deleteShipment}
                      customers={customerContacts}
                      users={employeeContacts}
                      projects={projects}
                      showToast={showToast}
                  />} />

                  <ReactRouterDOM.Route path="/payroll" element={<Payroll />}>
                  <ReactRouterDOM.Route index element={<PayrollDashboard employees={employeeContacts} payrollRecords={payrollRecords} settings={appSettings} />} />
                  <ReactRouterDOM.Route path="dashboard" element={<PayrollDashboard employees={employeeContacts} payrollRecords={payrollRecords} settings={appSettings} />} />
                  <ReactRouterDOM.Route path="employees" element={<PayrollEmployees employees={employeeContacts} roles={roles} addContact={addContact} updateContact={updateContact} deleteContact={deleteEmployee} showToast={showToast} documents={documents} addDocument={addDocument} deleteDocument={deleteDocument} settings={appSettings} setSettings={setAppSettings} />} />
                  {/* FIX: Pass the 'setSettings' prop to the PayrollRuns component to fix a missing property error. */}
                  <ReactRouterDOM.Route path="runs" element={<PayrollRuns payrollRecords={payrollRecords} employees={employeeContacts} setPayrollRecords={setPayrollRecords} settings={appSettings} setSettings={setAppSettings} showToast={showToast} addJournalEntry={addJournalEntry} accounts={accounts} addDocument={addDocument} deleteDocument={deleteDocument} updateContact={updateContact} />} />
                  <ReactRouterDOM.Route path="reports" element={<PayrollReports />}>
                      <ReactRouterDOM.Route index element={<PayrollSummary records={payrollRecords} employees={employeeContacts} settings={appSettings} />} />
                      <ReactRouterDOM.Route path="summary" element={<PayrollSummary records={payrollRecords} employees={employeeContacts} settings={appSettings} />} />
                      <ReactRouterDOM.Route path="compliance" element={<TaxCompliance records={payrollRecords} employees={employeeContacts} settings={appSettings} />} />
                  </ReactRouterDOM.Route>
                  <ReactRouterDOM.Route path="calculator" element={<SalaryCalculator settings={appSettings} />} />
                  </ReactRouterDOM.Route>
                  
                  <ReactRouterDOM.Route path="/accounting" element={<Accounting />}>
                    <ReactRouterDOM.Route index element={<AccountingOverview data={{transactions: transactions, accounts: accounts}} />} />
                    <ReactRouterDOM.Route path="overview" element={<AccountingOverview data={{transactions: transactions, accounts: accounts}} />} />
                    <ReactRouterDOM.Route path="chart-of-accounts" element={<ChartOfAccounts />}>
                        <ReactRouterDOM.Route index element={<AccountsList 
                        accounts={accounts} 
                        transactions={transactions} 
                        addAccount={addAccount}
                        updateAccount={updateAccount}
                        toggleAccountStatus={toggleAccountStatus}
                        showToast={showToast}
                        setAccounts={setAccounts}
                        setTransactions={setTransactions}
                        />} />
                        <ReactRouterDOM.Route path="list" element={<AccountsList
                        accounts={accounts} 
                        transactions={transactions} 
                        addAccount={addAccount}
                        updateAccount={updateAccount}
                        toggleAccountStatus={toggleAccountStatus}
                        showToast={showToast}
                        setAccounts={setAccounts}
                        setTransactions={setTransactions}
                        />} />
                    </ReactRouterDOM.Route>
                    <ReactRouterDOM.Route 
                        path="accounts/:accountCode" 
                        element={<AccountActivity accounts={accounts} transactions={transactions} settings={appSettings} />}
                    />
                    {/* FIX: Pass missing 'projects' prop to the JournalEntries component. */}
                    <ReactRouterDOM.Route path="journal-entries" element={<JournalEntries
                        transactions={transactions}
                        accounts={accounts}
                        addJournalEntry={addJournalEntry}
                        updateJournalEntry={updateJournalEntry}
                        deleteJournalEntry={deleteJournalEntry}
                        showToast={showToast}
                        settings={appSettings}
                        projects={projects}
                    />} />
                    <ReactRouterDOM.Route path="audit-trail" element={<AuditTrail transactions={transactions} />} />
                    <ReactRouterDOM.Route path="reports/*" element={<Reports />} />
                    <ReactRouterDOM.Route path="report/trial-balance" element={<TrialBalance accounts={accounts} transactions={transactions} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/balance-sheet" element={<BalanceSheet accounts={accounts} transactions={transactions} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/profit-loss" element={<ProfitLoss accounts={accounts} transactions={transactions} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/vat-report" element={<VATReport accounts={accounts} transactions={transactions} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/creditors-list" element={<CreditorsList bills={bills} contacts={supplierContacts} payments={payments} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/debtors-list" element={<DebtorsList invoices={invoices} contacts={customerContacts} payments={payments} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/cash-flow" element={<CashFlowStatement accounts={accounts} transactions={transactions} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/general-ledger" element={<GeneralLedger accounts={accounts} transactions={transactions} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/management-accounts" element={<ManagementAccounts accounts={accounts} transactions={transactions} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/audited-financial-statements" element={<AuditedFinancialStatements accounts={accounts} transactions={transactions} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/customer-statement" element={<CustomerStatement invoices={invoices} payments={payments} contacts={customerContacts} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/sales-by-customer" element={<SalesByCustomer invoices={invoices} contacts={customerContacts} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/supplier-statement" element={<SupplierStatement bills={bills} payments={payments} contacts={supplierContacts} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/purchases-by-supplier" element={<PurchasesBySupplier bills={bills} contacts={supplierContacts} settings={appSettings}/>} />
                    <ReactRouterDOM.Route path="report/invoice-analysis" element={<InvoiceAnalysis invoices={invoices} transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/analytic-report" element={<AnalyticReport transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/unrealized-currency" element={<UnrealizedCurrency transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/deferred-expense" element={<DeferredExpense transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/deferred-revenue" element={<DeferredRevenue transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/depreciation-schedule" element={<DepreciationSchedule accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/disallowed-expenses" element={<DisallowedExpenses transactions={transactions} accounts={accounts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="report/partner-ledger" element={<PartnerLedger invoices={invoices} bills={bills} payments={payments} contacts={contacts} settings={appSettings} />} />
                    <ReactRouterDOM.Route path="taxes" element={<Taxes />} />
                    <ReactRouterDOM.Route path="asset-models" element={<AssetModels />} />
                    <ReactRouterDOM.Route path="lock-dates" element={<LockDates settings={appSettings} setSettings={setAppSettings} showToast={showToast} />} />
                    <ReactRouterDOM.Route path="data-management" element={<DataManagement />}>
                        {/* FIX: Add missing 'currentCompanyId' prop to the ManageChartOfAccounts component. */}
                        <ReactRouterDOM.Route path="manage-coa" element={<ManageChartOfAccounts showToast={showToast} setAccounts={setAccounts} setTransactions={setTransactions} chartOfAccountsType={chartOfAccountsType} setChartOfAccountsType={setChartOfAccountsType} currentCompanyId="company_1" />} />
                        <ReactRouterDOM.Route path="manage-trial-balance" element={<ManageTrialBalance accounts={accounts} showToast={showToast} setAccounts={setAccounts} setTransactions={setTransactions} />} />
                        <ReactRouterDOM.Route path="bulk-export" element={<BulkDataExport accounts={accounts} transactions={transactions} showToast={showToast} />} />
                        <ReactRouterDOM.Route path="manage-journal-entries" element={<ManageJournalEntries showToast={showToast} transactions={transactions} />} />
                    </ReactRouterDOM.Route>
                  </ReactRouterDOM.Route>

                  <ReactRouterDOM.Route path="/banking" element={<Banking />}>
                  <ReactRouterDOM.Route index element={<BankingOverview bankAccounts={bankAccounts} bankTransactions={bankTransactions} transactions={transactions} settings={appSettings}/>} />
                  <ReactRouterDOM.Route path="overview" element={<BankingOverview bankAccounts={bankAccounts} bankTransactions={bankTransactions} transactions={transactions} settings={appSettings}/>} />
                  <ReactRouterDOM.Route path="accounts" element={<BankAccounts bankAccounts={bankAccounts} addBankAccount={addBankAccount} updateBankAccount={updateBankAccount} deleteBankAccount={deleteBankAccount} accounts={accounts} />} />
                  <ReactRouterDOM.Route path="reconciliation" element={<BankReconciliation 
                    bankAccounts={bankAccounts} 
                    bankTransactions={bankTransactions} 
                    setBankTransactions={setBankTransactions} 
                    addBankTransaction={addBankTransaction} 
                    transactions={transactions} 
                    accounts={accounts} 
                    settings={appSettings} 
                    showToast={showToast} 
                    addJournalEntry={addJournalEntry} 
                    contacts={contacts} 
                    addAccount={addAccount}
                    addContact={addContact}
                    documents={documents}
                    addDocument={addDocument}
                    deleteDocument={deleteDocument}
                    currentUser={currentUser}
                  />} />
                  </ReactRouterDOM.Route>
                  
                  <ReactRouterDOM.Route 
                  path="/documents" 
                  element={<Documents
                      documents={documents}
                      addDocument={addDocument}
                      deleteDocument={deleteDocument}
                      contacts={contacts}
                      showToast={showToast}
                      updateDocument={updateDocument}
                  />} 
                  />
                  <ReactRouterDOM.Route 
                  path="/settings/*" 
                  element={<Settings 
                      settings={appSettings} 
                      setSettings={setAppSettings}
                      showToast={showToast}
                      users={employeeContacts}
                      roles={roles}
                      inviteUser={inviteUser}
                      updateUser={updateContact}
                      deleteUser={deleteEmployee}
                      updateRole={updateRole}
                      addRole={addRole}
                      allPermissions={allPermissions}
                      communications={communications}
                      contacts={contacts}
                      chartOfAccountsType={chartOfAccountsType}
                      setChartOfAccountsType={setChartOfAccountsType}
                      documents={documents}
                      addDocument={addDocument}
                      deleteDocument={deleteDocument}
                      currentUser={currentUser}
                      subscriptionPlans={subscriptionPlans}
                      companies={mockCompanies}
                  />} 
                  />
                  <ReactRouterDOM.Route path="/profile" element={<Profile currentUser={currentUser} updateUser={updateContact} showToast={showToast} />} />
                  <ReactRouterDOM.Route path="/assets" element={<Assets assets={assets} addAsset={addAsset} updateAsset={updateAsset} deleteAsset={deleteAsset} locations={locations} employees={employeeContacts} showToast={showToast} addJournalEntry={addJournalEntry} accounts={accounts} transactions={transactions} documents={documents} addDocument={addDocument} deleteDocument={deleteDocument} />} />
                  <ReactRouterDOM.Route path="/assets/models" element={<AssetModels />} />
                  <ReactRouterDOM.Route path="/hospital" element={<Hospital />} />
                  <ReactRouterDOM.Route path="/pms" element={<PMS />} />
                  <ReactRouterDOM.Route 
                  path="/insurance" 
                  element={<Insurance 
                      policies={insurancePolicies} 
                      claims={insuranceClaims} 
                      contacts={contacts} 
                      showToast={showToast} 
                      addPolicy={addInsurancePolicy}
                      updatePolicy={updateInsurancePolicy}
                      deletePolicy={deleteInsurancePolicy}
                      addClaim={addInsuranceClaim}
                      updateClaim={updateInsuranceClaim}
                      deleteClaim={deleteInsuranceClaim}
                  />} 
                  />
                    <ReactRouterDOM.Route 
                      path="/library"
                      element={<Library 
                        libraryItems={libraryItems}
                        loans={loans}
                        contacts={contacts}
                        handleCheckoutItem={handleCheckoutItem}
                        handleCheckinItem={handleCheckinItem}
                        addContact={addContact}
                        addLibraryItem={addLibraryItem}
                        documents={documents}
                        addDocument={addDocument}
                        deleteDocument={deleteDocument}
                        showToast={showToast}
                        updateContact={updateContact}
                        deleteContact={deleteContact}
                      />}
                    />
              </ReactRouterDOM.Route>
          </ReactRouterDOM.Route>

        </ReactRouterDOM.Routes>
      </ReactRouterDOM.HashRouter>
    </>
  );
}

export default App;