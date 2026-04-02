# FinFlow – Finance Dashboard

A clean, interactive finance dashboard built with vanilla HTML, CSS, and JavaScript.

## 📁 Project Structure

```
finflow/
├── index.html        # Main HTML entry point
├── css/
│   └── style.css     # All styles and responsive layout
├── js/
│   ├── data.js       # Transaction data & constants
│   ├── charts.js     # Chart.js chart initializers
│   └── app.js        # Main app logic, state, interactions
└── README.md
```

## 🚀 How to Run

### Option 1 – Open directly (simplest)
Just double-click `index.html` in your file manager. It will open in your default browser.

> **Note:** Fonts load from Google Fonts and Chart.js loads from a CDN, so an internet connection is needed on first load. After that, browsers cache them.

### Option 2 – Local dev server (recommended)
If you have Node.js installed:

```bash
cd finflow
npx serve .
```

Or with Python:
```bash
# Python 3
cd finflow
python -m http.server 3000
```
Then visit `http://localhost:3000`

---

## ✨ Features

### Dashboard Overview
- Summary cards: Total Balance, Income, Expenses
- Balance trend line chart (monthly)
- Spending breakdown doughnut chart
- Recent transactions list

### Transactions
- Full transaction list with all details
- Filter by type (All / Income / Expense)
- Filter by category
- Sort by date or amount
- Live search bar in top nav

### Insights
- Highest spending category with visual bars
- Month-over-month comparison
- Savings rate calculation
- Average daily expense
- Income vs Expense bar chart
- Category polar area chart

### Role-Based UI
- **Admin**: Can view all data + add new transactions
- **Viewer**: Read-only mode; Add Transaction button is hidden
- Switch roles using the toggle in the bottom-left sidebar

---

## 🛠 Tech Stack

- **HTML5 / CSS3 / Vanilla JS** — no build tools required
- **Chart.js 4.4** — via CDN for all charts
- **Google Fonts** — Syne, DM Mono, Instrument Sans

---

## 📋 Assignment Requirements Covered

| Requirement | Status |
|---|---|
| Summary cards (Balance, Income, Expenses) | ✅ |
| Time-based visualization (line chart) | ✅ |
| Categorical visualization (doughnut/polar) | ✅ |
| Transactions list with Date, Amount, Category, Type | ✅ |
| Filtering (type, category) | ✅ |
| Sorting & Search | ✅ |
| Role-based UI (Admin / Viewer) | ✅ |
| Insights: highest category, monthly comparison | ✅ |
| State management (filters, role, data) | ✅ |
| Responsive design | ✅ |
| Clean & readable UI | ✅ |
| Empty/no-data state handling | ✅ |
