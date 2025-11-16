// Calculate correct account balances from journal transactions
// This includes the opening balance entries (JE-000) and all subsequent transactions
const mockTransactions = [
  // Opening balances
  { id: 'T000a', accountCode: '1010', debit: 50000, credit: 0, status: 'Posted' },
  { id: 'T000b', accountCode: '1300', debit: 75000, credit: 0, status: 'Posted' },
  { id: 'T000c', accountCode: '1500', debit: 200000, credit: 0, status: 'Posted' },
  { id: 'T000d', accountCode: '1600', debit: 80000, credit: 0, status: 'Posted' },
  { id: 'T000e', accountCode: '1700', debit: 25000, credit: 0, status: 'Posted' },
  { id: 'T000f', accountCode: '2500', debit: 0, credit: 100000, status: 'Posted' },
  { id: 'T000g', accountCode: '3000', debit: 0, credit: 300000, status: 'Posted' },
  { id: 'T000h', accountCode: '3100', debit: 0, credit: 30000, status: 'Posted' },
  // Operating transactions
  { id: 'T001', accountCode: '1010', debit: 2500, credit: 0, status: 'Posted' },
  { id: 'T001b', accountCode: '1200', debit: 0, credit: 2500, status: 'Posted' },
  { id: 'T002', accountCode: '4000', debit: 0, credit: 5000, status: 'Posted' },
  { id: 'T002b', accountCode: '1200', debit: 5000, credit: 0, status: 'Posted' },
  { id: 'T003', accountCode: '6050', debit: 500, credit: 0, status: 'Posted' },
  { id: 'T003b', accountCode: '2000', debit: 0, credit: 500, status: 'Posted' },
  { id: 'T004', accountCode: '4100', debit: 0, credit: 2500, status: 'Posted' },
  { id: 'T004b', accountCode: '1200', debit: 2500, credit: 0, status: 'Posted' },
  { id: 'T005', accountCode: '6020', debit: 1000, credit: 0, status: 'Posted' },
  { id: 'T005b', accountCode: '1010', debit: 0, credit: 1000, status: 'Posted' },
  { id: 'T006', accountCode: '1200', debit: 850, credit: 0, status: 'Draft' },
  { id: 'T007', accountCode: '4000', debit: 0, credit: 850, status: 'Draft' },
  { id: 'T008', accountCode: '1010', debit: 1250.75, credit: 0, status: 'Posted' },
  { id: 'T009', accountCode: '1200', debit: 0, credit: 1250.75, status: 'Posted' },
  { id: 'T010', accountCode: '6050', debit: 1500, credit: 0, status: 'Posted' },
  { id: 'T011', accountCode: '2000', debit: 0, credit: 1500, status: 'Posted' },
  { id: 'T012', accountCode: '6010', debit: 1000, credit: 0, status: 'Posted' },
  { id: 'T013', accountCode: '1010', debit: 0, credit: 1000, status: 'Posted' },
  { id: 'T014', accountCode: '1010', debit: 850, credit: 0, status: 'Posted' },
  { id: 'T015', accountCode: '1200', debit: 0, credit: 850, status: 'Posted' },
  { id: 'T016', accountCode: '2000', debit: 1500, credit: 0, status: 'Posted' },
  { id: 'T017', accountCode: '1010', debit: 0, credit: 1500, status: 'Posted' },
  { id: 'T018', accountCode: '1010', debit: 3000, credit: 0, status: 'Posted' },
  { id: 'T019', accountCode: '4000', debit: 0, credit: 3000, status: 'Posted' },
  { id: 'T020', accountCode: '5000', debit: 3500, credit: 0, status: 'Posted' },
  { id: 'T021', accountCode: '1300', debit: 0, credit: 3500, status: 'Posted' },
  { id: 'T022', accountCode: '6030', debit: 800, credit: 0, status: 'Posted' },
  { id: 'T023', accountCode: '1010', debit: 0, credit: 800, status: 'Posted' },
  { id: 'T024', accountCode: '7000', debit: 500, credit: 0, status: 'Posted' },
  { id: 'T025', accountCode: '1010', debit: 0, credit: 500, status: 'Posted' },
];

// Only use Posted transactions
const postedTxs = mockTransactions.filter(t => t.status === 'Posted');

// Calculate net balance for each account (Debit - Credit)
const balances = {};
postedTxs.forEach(tx => {
  if (!balances[tx.accountCode]) balances[tx.accountCode] = 0;
  balances[tx.accountCode] += tx.debit - tx.credit;
});

console.log('Calculated Account Balances from Journal Transactions:');
console.log('=======================================================\n');

// Group by account type
const assets = {};
const liabilities = {};
const equity = {};
const revenue = {};
const expenses = {};

// Account classifications
const accountTypes = {
  '1010': 'Asset', '1200': 'Asset', '1300': 'Asset', '1500': 'Asset', '1600': 'Asset', '1700': 'Asset',
  '2000': 'Liability', '2500': 'Liability',
  '3000': 'Equity', '3100': 'Equity',
  '4000': 'Revenue', '4100': 'Revenue',
  '5000': 'Expense', '6010': 'Expense', '6020': 'Expense', '6030': 'Expense', '6050': 'Expense', '7000': 'Expense'
};

Object.keys(balances).sort().forEach(code => {
  const type = accountTypes[code] || 'Unknown';
  const balance = balances[code];
  
  if (type === 'Asset') assets[code] = balance;
  else if (type === 'Liability') liabilities[code] = balance;
  else if (type === 'Equity') equity[code] = balance;
  else if (type === 'Revenue') revenue[code] = balance;
  else if (type === 'Expense') expenses[code] = balance;
});

console.log('ASSETS:');
let totalAssets = 0;
Object.keys(assets).forEach(code => {
  console.log(`  ${code}: ${assets[code]}`);
  totalAssets += assets[code];
});
console.log(`  Total Assets: ${totalAssets}\n`);

console.log('LIABILITIES:');
let totalLiabilities = 0;
Object.keys(liabilities).forEach(code => {
  console.log(`  ${code}: ${liabilities[code]}`);
  totalLiabilities += liabilities[code];
});
console.log(`  Total Liabilities: ${totalLiabilities}\n`);

console.log('EQUITY:');
let totalEquity = 0;
Object.keys(equity).forEach(code => {
  console.log(`  ${code}: ${equity[code]}`);
  totalEquity += equity[code];
});
console.log(`  Total Equity: ${totalEquity}\n`);

console.log('REVENUE:');
let totalRevenue = 0;
Object.keys(revenue).forEach(code => {
  console.log(`  ${code}: ${revenue[code]}`);
  totalRevenue += revenue[code];
});
console.log(`  Total Revenue: ${totalRevenue}\n`);

console.log('EXPENSES:');
let totalExpenses = 0;
Object.keys(expenses).forEach(code => {
  console.log(`  ${code}: ${expenses[code]}`);
  totalExpenses += expenses[code];
});
console.log(`  Total Expenses: ${totalExpenses}\n`);

console.log('=======================================================');
console.log('VERIFICATION:');
console.log('=======================================================');
const totalDebits = postedTxs.reduce((sum, tx) => sum + tx.debit, 0);
const totalCredits = postedTxs.reduce((sum, tx) => sum + tx.credit, 0);
console.log(`Total Debits: ${totalDebits}`);
console.log(`Total Credits: ${totalCredits}`);
console.log(`Debits = Credits: ${totalDebits === totalCredits ? '✓ YES' : '✗ NO'}\n`);

console.log(`Assets: ${totalAssets}`);
console.log(`Liabilities: ${totalLiabilities}`);
console.log(`Equity: ${totalEquity}`);
console.log(`Net Income (Revenue - Expenses): ${totalRevenue - totalExpenses}`);
console.log(`Liabilities + Equity + Net Income: ${totalLiabilities + totalEquity + (totalRevenue - totalExpenses)}`);
console.log(`Balance Sheet Equation: ${totalAssets === (totalLiabilities + totalEquity + (totalRevenue - totalExpenses)) ? '✓ BALANCED' : '✗ UNBALANCED'}`);
