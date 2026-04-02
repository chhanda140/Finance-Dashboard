// ============ CONSTANTS ============
const CAT_COLORS = {
  Food: '#f5a742',
  Transport: '#42d4f5',
  Shopping: '#c8f542',
  Health: '#42f5a7',
  Entertainment: '#a742f5',
  Salary: '#42f5a7',
  Investment: '#f5e642',
  Utilities: '#7a7f8e',
  Other: '#e8eaf0'
};

const CAT_EMOJI = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Health: '💊',
  Entertainment: '🎬',
  Salary: '💼',
  Investment: '📈',
  Utilities: '💡',
  Other: '📦'
};

// ============ INITIAL TRANSACTION DATA ============
const INITIAL_TRANSACTIONS = [
  { id: 1,  name: 'Monthly Salary',       amount: 5000.00, type: 'income',  cat: 'Salary',        date: '2026-04-01' },
  { id: 2,  name: 'Freelance Project',    amount: 1500.00, type: 'income',  cat: 'Investment',    date: '2026-04-02' },
  { id: 3,  name: 'Whole Foods Market',   amount: 187.40,  type: 'expense', cat: 'Food',          date: '2026-04-03' },
  { id: 4,  name: 'Netflix',              amount: 15.99,   type: 'expense', cat: 'Entertainment', date: '2026-04-03' },
  { id: 5,  name: 'Uber Ride',            amount: 22.50,   type: 'expense', cat: 'Transport',     date: '2026-04-04' },
  { id: 6,  name: 'Amazon Purchase',      amount: 340.00,  type: 'expense', cat: 'Shopping',      date: '2026-04-04' },
  { id: 7,  name: 'Gym Membership',       amount: 45.00,   type: 'expense', cat: 'Health',        date: '2026-04-05' },
  { id: 8,  name: 'Electric Bill',        amount: 89.20,   type: 'expense', cat: 'Utilities',     date: '2026-04-06' },
  { id: 9,  name: 'Dividend Income',      amount: 320.00,  type: 'income',  cat: 'Investment',    date: '2026-04-07' },
  { id: 10, name: "Trader Joe's",         amount: 92.15,   type: 'expense', cat: 'Food',          date: '2026-04-08' },
  { id: 11, name: 'Nike Online Store',    amount: 210.00,  type: 'expense', cat: 'Shopping',      date: '2026-04-09' },
  { id: 12, name: 'Spotify Premium',      amount: 9.99,    type: 'expense', cat: 'Entertainment', date: '2026-04-10' },
  { id: 13, name: 'Doctor Visit',         amount: 80.00,   type: 'expense', cat: 'Health',        date: '2026-04-11' },
  { id: 14, name: 'Gas Station',          amount: 55.30,   type: 'expense', cat: 'Transport',     date: '2026-04-12' },
  { id: 15, name: 'Bonus Payment',        amount: 1680.00, type: 'income',  cat: 'Salary',        date: '2026-04-13' },
  { id: 16, name: 'Internet Bill',        amount: 59.99,   type: 'expense', cat: 'Utilities',     date: '2026-04-14' },
  { id: 17, name: 'Coffee Shop',          amount: 34.50,   type: 'expense', cat: 'Food',          date: '2026-04-15' },
  { id: 18, name: 'H&M Clothing',         amount: 145.80,  type: 'expense', cat: 'Shopping',      date: '2026-04-16' },
  { id: 19, name: 'Cinema Tickets',       amount: 28.00,   type: 'expense', cat: 'Entertainment', date: '2026-04-17' },
  { id: 20, name: 'Pharmacy',             amount: 31.40,   type: 'expense', cat: 'Health',        date: '2026-04-18' },
];

// Mutable state copy (allows new additions)
let transactions = [...INITIAL_TRANSACTIONS];
