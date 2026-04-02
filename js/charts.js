// ============ CHART INSTANCES ============
const charts = {};

function destroyChart(key) {
  if (charts[key]) {
    charts[key].destroy();
    charts[key] = null;
  }
}

function getChartDefaults() {
  Chart.defaults.color = '#7a7f8e';
  Chart.defaults.borderColor = '#232730';
  Chart.defaults.font.family = "'DM Mono', monospace";
}

// ---- Line Chart (Balance Trend) ----
function initLineChart() {
  destroyChart('line');
  const ctx = document.getElementById('lineChart');
  if (!ctx) return;
  getChartDefaults();

  charts.line = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
      datasets: [
        {
          label: 'Income',
          data: [6200, 7100, 8900, 6800, 7500, 7900, 8500],
          borderColor: '#42f5a7',
          backgroundColor: 'rgba(66,245,167,0.08)',
          tension: 0.4,
          pointBackgroundColor: '#42f5a7',
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          borderWidth: 2,
        },
        {
          label: 'Expense',
          data: [2900, 3100, 4200, 2800, 3000, 3150, 3245],
          borderColor: '#f54272',
          backgroundColor: 'rgba(245,66,114,0.06)',
          tension: 0.4,
          pointBackgroundColor: '#f54272',
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          borderWidth: 2,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: '#1a1d24' } },
        y: { grid: { color: '#1a1d24' }, ticks: { callback: v => '$' + v.toLocaleString() } }
      },
      interaction: { intersect: false, mode: 'index' }
    }
  });
}

// ---- Doughnut Chart (Spending Breakdown) ----
function initDoughnutChart() {
  destroyChart('doughnut');
  const ctx = document.getElementById('doughnutChart');
  if (!ctx) return;

  const cats = getCatTotals();
  const labels = Object.keys(cats);
  const values = Object.values(cats);
  const colors = labels.map(l => CAT_COLORS[l] || '#7a7f8e');

  charts.doughnut = new Chart(ctx.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 0,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right',
          labels: { boxWidth: 10, padding: 12, font: { size: 11 } }
        },
        tooltip: {
          callbacks: { label: ctx => ` $${ctx.parsed.toFixed(2)}` }
        }
      },
      cutout: '68%',
    }
  });
}

// ---- Bar Chart (Insights) ----
function initBarChart() {
  destroyChart('bar');
  const ctx = document.getElementById('barChart');
  if (!ctx) return;

  charts.bar = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
      datasets: [
        {
          label: 'Income',
          data: [7100, 8900, 6800, 7500, 7900, 8500],
          backgroundColor: 'rgba(66,245,167,0.75)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Expense',
          data: [3100, 4200, 2800, 3000, 3150, 3245],
          backgroundColor: 'rgba(245,66,114,0.65)',
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { boxWidth: 10, font: { size: 11 } } }
      },
      scales: {
        x: { grid: { color: '#1a1d24' } },
        y: { grid: { color: '#1a1d24' }, ticks: { callback: v => '$' + v.toLocaleString() } }
      }
    }
  });
}

// ---- Polar Area Chart (Category Distribution) ----
function initPolarChart() {
  destroyChart('polar');
  const ctx = document.getElementById('pieChart2');
  if (!ctx) return;

  const cats = getCatTotals();
  const labels = Object.keys(cats);
  const values = Object.values(cats);
  const colors = labels.map(l => (CAT_COLORS[l] || '#7a7f8e') + 'bb');

  charts.polar = new Chart(ctx.getContext('2d'), {
    type: 'polarArea',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right',
          labels: { boxWidth: 10, font: { size: 11 } }
        }
      }
    }
  });
}

function initDashboardCharts() {
  setTimeout(() => {
    initLineChart();
    initDoughnutChart();
  }, 60);
}

function initInsightCharts() {
  setTimeout(() => {
    initBarChart();
    initPolarChart();
  }, 60);
}
