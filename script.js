// Load data from localStorage
let incomes = JSON.parse(localStorage.getItem('incomes')) || [];
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Elements
const incomeForm = document.getElementById('income-form');
const expenseForm = document.getElementById('expense-form');
const incomeList = document.getElementById('income-list');
const expenseList = document.getElementById('expense-list');
const totalIncomeEl = document.getElementById('total-income');
const totalExpensesEl = document.getElementById('total-expenses');
const balanceEl = document.getElementById('balance');
const expenseChartCanvas = document.getElementById('expense-chart');
const resetBtn = document.getElementById('reset-btn');

let expenseChart; // Global chart instance

// Function to save data
function saveData() {
    localStorage.setItem('incomes', JSON.stringify(incomes));
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Function to reset all data
function resetData() {
    if (confirm('Tem a certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
        incomes = [];
        expenses = [];
        saveData();
        updateSummary();
        renderLists();
        renderChart();
        incomeForm.reset();
        expenseForm.reset();
    }
}

// Function to update summary
function updateSummary() {
    const totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const balance = totalIncome - totalExpenses;
    
    totalIncomeEl.textContent = totalIncome.toFixed(2) + ' €';
    totalExpensesEl.textContent = totalExpenses.toFixed(2) + ' €';
    balanceEl.textContent = balance.toFixed(2) + ' €';
}

// Function to render lists
function renderLists() {
    incomeList.innerHTML = '';
    incomes.forEach((inc, index) => {
        const li = document.createElement('li');
        li.textContent = `${inc.description}: ${inc.amount.toFixed(2)} €`;
        incomeList.appendChild(li);
    });
    
    expenseList.innerHTML = '';
    expenses.forEach((exp, index) => {
        const li = document.createElement('li');
        li.textContent = `${exp.category} - ${exp.description}: ${exp.amount.toFixed(2)} €`;
        expenseList.appendChild(li);
    });
}

// Function to render chart
function renderChart() {
    if (expenseChart) {
        expenseChart.destroy();
    }
    const categories = {};
    expenses.forEach(exp => {
        categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
    });
    
    const labels = Object.keys(categories);
    const data = Object.values(categories);
    
    expenseChart = new Chart(expenseChartCanvas, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Gastos por Categoria'
                }
            }
        }
    });
}

// Event listeners
incomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('income-amount').value);
    const description = document.getElementById('income-description').value;
    incomes.push({ amount, description });
    saveData();
    updateSummary();
    renderLists();
    incomeForm.reset();
});
Reset button listener
resetBtn.addEventListener('click', resetData);

// 
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('expense-amount').value);
    const category = document.getElementById('expense-category').value;
    const description = document.getElementById('expense-description').value;
    expenses.push({ amount, category, description });
    saveData();
    updateSummary();
    renderLists();
    renderChart();
    expenseForm.reset();
});

// Initial render
updateSummary();
renderLists();
renderChart();