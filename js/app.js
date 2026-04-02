// ============ APP STATE ============
let currentRole = 'admin';
let currentFilter = 'all';
let currentCat = 'all';
let currentSort = 'date-desc';
let searchQuery = '';
let currentPage = 'dashboard';

// ============ HELPERS ============
function fmtAmt(amount, type) {
  const sign = type === 'income' ? '+' : '-';
  return `${sign}$${amount.toFixed(2)}`;
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getTotals() {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = 24380.50 + (income - transactions.filter(t => t.type === 'income' && t.id <= 20).reduce((s, t) => s + t.amount, 0))
                           - (expense - transactions.filter(t => t.type === 'expense' && t.id <= 20).reduce((s, t) => s + t.amount, 0));
  return { income, expense, balance: 24380.50 };
}

function getCatTotals() {
  const cats = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    cats[t.cat] = (cats[t.cat] || 0) + t.amount;
  });
  return cats;
}

function getFiltered() {
  return transactions
    .filter(t => {
      if (currentFilter !== 'all' && t.type !== currentFilter) return false;
      if (currentCat !== 'all' && t.cat !== currentCat) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!t.name.toLowerCase().includes(q) && !t.cat.toLowerCase().includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (currentSort === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (currentSort === 'date-asc')  return new Date(a.date) - new Date(b.date);
      if (currentSort === 'amount-desc') return b.amount - a.amount;
      if (currentSort === 'amount-asc')  return a.amount - b.amount;
      return 0;
    });
}

// ============ RENDER ============
function renderTxnItem(t) {
  const color = CAT_COLORS[t.cat] || '#7a7f8e';
  const emoji = CAT_EMOJI[t.cat] || '📦';
  return `
    <div class="txn-item">
      <div class="txn-icon" style="background:${color}22">
        <span>${emoji}</span>
      </div>
      <div class="txn-info">
        <div class="txn-name">${t.name}</div>
        <div class="txn-date">${fmtDate(t.date)}</div>
      </div>
      <div class="txn-cat" style="background:${color}22; color:${color}">${t.cat}</div>
      <div class="txn-type" style="color:${t.type === 'income' ? 'var(--income)' : 'var(--expense)'}">${t.type}</div>
      <div class="txn-amount ${t.type}">${fmtAmt(t.amount, t.type)}</div>
    </div>
  `;
}

function renderRecentTxns() {
  const el = document.getElementById('recentTxnList');
  if (!el) return;
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
  el.innerHTML = recent.length
    ? recent.map(renderTxnItem).join('')
    : emptyState();
}

function renderFullTxns() {
  const el = document.getElementById('fullTxnList');
  if (!el) return;
  const filtered = getFiltered();
  el.innerHTML = filtered.length
    ? filtered.map(renderTxnItem).join('')
    : emptyState();
}

function emptyState() {
  return `<div class="empty-state">
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="20" cy="20" r="16"/>
      <path d="M14 20h12M20 14v12"/>
    </svg>
    <p>No transactions found</p>
  </div>`;
}

function updateSummaryCards() {
  const t = getTotals();
  document.getElementById('totalBalance').textContent = '$' + t.balance.toLocaleString('en-US', { minimumFractionDigits: 2 });
  document.getElementById('totalIncome').textContent  = '$' + t.income.toLocaleString('en-US', { minimumFractionDigits: 2 });
  document.getElementById('totalExpenses').textContent = '$' + t.expense.toLocaleString('en-US', { minimumFractionDigits: 2 });
}

function renderInsights() {
  const cats = getCatTotals();
  const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const maxAmt = sorted[0]?.[1] || 1;

  // Top category
  document.getElementById('topCatName').textContent = sorted[0]?.[0] || '—';
  document.getElementById('topCatAmt').textContent  = `$${(sorted[0]?.[1] || 0).toFixed(2)} this month`;

  // Spend bars
  document.getElementById('spendBars').innerHTML = sorted.slice(0, 5).map(([cat, amt]) => `
    <div class="spend-cat">
      <span class="spend-cat-name"><span>${CAT_EMOJI[cat] || '📦'}</span>${cat}</span>
      <span class="spend-cat-amt">$${amt.toFixed(0)}</span>
    </div>
    <div class="bar-track">
      <div class="bar-fill" style="width:${(amt / maxAmt * 100).toFixed(1)}%; background:${CAT_COLORS[cat] || '#7a7f8e'}"></div>
    </div>
  `).join('');

  // Savings rate
  const t = getTotals();
  const savings = t.income > 0 ? ((t.income - t.expense) / t.income * 100).toFixed(1) : '0.0';
  document.getElementById('savingsRate').textContent = savings + '%';
  document.getElementById('obsText').textContent =
    parseFloat(savings) >= 50
      ? 'Savings rate this month. Excellent financial discipline!'
      : parseFloat(savings) >= 30
      ? 'Savings rate this month. You\'re on a healthy track.'
      : 'Savings rate this month. Consider reducing discretionary spend.';
  document.getElementById('avgDaily').textContent = '$' + (t.expense / 30).toFixed(2);

  // Comparison bars (mock previous month data)
  const mockComp = [
    { cat: 'Food',    cur: 314,  prev: 280 },
    { cat: 'Shop',   cur: 696,  prev: 520 },
    { cat: 'Health', cur: 156,  prev: 200 },
    { cat: 'Trans',  cur: 78,   prev: 90  },
  ];
  const compMax = Math.max(...mockComp.flatMap(c => [c.cur, c.prev]));
  document.getElementById('compBars').innerHTML = mockComp.map(c => `
    <div class="comp-row">
      <span class="comp-label">${c.cat}</span>
      <div class="comp-bar">
        <div class="comp-fill" style="width:${(c.cur / compMax * 100).toFixed(1)}%; background:var(--accent2)"></div>
      </div>
      <span class="comp-val">$${c.cur}</span>
    </div>
  `).join('');
}

// ============ NAVIGATION ============
function showPage(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  if (el) el.classList.add('active');
  currentPage = page;

  const titles = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };
  document.getElementById('pageTitle').textContent = titles[page] || page;

  if (page === 'dashboard') {
    updateSummaryCards();
    renderRecentTxns();
    initDashboardCharts();
  }
  if (page === 'transactions') renderFullTxns();
  if (page === 'insights') {
    renderInsights();
    initInsightCharts();
  }
}

// ============ ROLE ============
function setRole(role, btn) {
  currentRole = role;
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const badge = document.getElementById('roleBadge');
  badge.className = 'role-badge ' + role;
  badge.textContent = role.charAt(0).toUpperCase() + role.slice(1);

  const addBtn = document.getElementById('addBtn');
  if (addBtn) addBtn.style.display = role === 'admin' ? 'flex' : 'none';
}

// ============ FILTERS ============
function filterType(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFullTxns();
}

function filterCat(val) {
  currentCat = val;
  renderFullTxns();
}

function sortTxn(val) {
  currentSort = val;
  renderFullTxns();
}

function handleSearch(val) {
  searchQuery = val;
  if (currentPage === 'transactions') renderFullTxns();
}

function setTimeFilter(t, btn) {
  document.querySelectorAll('.tabs .tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // In a real app, this would re-filter chart data
}

// ============ MODAL ============
function openModal() {
  if (currentRole !== 'admin') return;
  const dateInput = document.getElementById('f-date');
  dateInput.valueAsDate = new Date();
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('f-name').focus();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function addTransaction() {
  const name   = document.getElementById('f-name').value.trim();
  const amount = parseFloat(document.getElementById('f-amount').value);
  const type   = document.getElementById('f-type').value;
  const cat    = document.getElementById('f-cat').value;
  const date   = document.getElementById('f-date').value;

  if (!name)            return alert('Please enter a description.');
  if (!amount || amount <= 0) return alert('Please enter a valid amount.');
  if (!date)            return alert('Please select a date.');

  transactions.unshift({ id: Date.now(), name, amount, type, cat, date });

  closeModal();
  updateSummaryCards();
  renderRecentTxns();
  renderFullTxns();
  initDashboardCharts();

  // Reset form
  document.getElementById('f-name').value = '';
  document.getElementById('f-amount').value = '';
}

// Close modal when clicking backdrop
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// Close modal on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  updateSummaryCards();
  renderRecentTxns();
  initDashboardCharts();
});
