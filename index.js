const form = document.querySelector('.add');
const incomeList = document.querySelector('ul.income-list');
const expenseList = document.querySelector('ul.expense-list');

const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');

let transactions =
  localStorage.getItem('transactions') !== null
    ? JSON.parse(localStorage.getItem('transactions'))
    : [];

// Income Template
function generateTemplateInc(id, source, amount, time) {
  return `
  <li data-id="${id}"
  class="flex justify-between items-center mb-3 p-4  border-l-[10px] border-green-400  shadow-lg rounded-lg px-6 py-4">
  <span>
    <p class="font-semibold text-[#091f47]"> ${source}</p>
    <p class="text-sm text-gray-500">${time}</p>
  </span>
  <!-- Right content -->
  <div class="flex items-center gap-3">
    <span class="font-medium text-[#091f47]"> $${Math.abs(amount)}</span>
    <i class="bi bi-trash delete text-gray-500 hover:text-green-600 cursor-pointer"></i>
  </div>
</li>
    `;
}
// Expense Template
function generateTemplateExp(id, source, amount, time) {
  return `
  <li data-id="${id}"
  class="flex justify-between items-center mb-3 p-4 border-l-[10px] border-red-400  shadow-lg rounded-lg py-4 ">
  <span>
    <p class="font-semibold text-[#091f47]">${source}</p>
    <p class="text-sm text-gray-500"> ${time}</p>
  </span>
  <!-- Right Content  -->

  <div class="flex items-center gap-3">
    <span class="font-medium text-[#091f47]">$${Math.abs(amount)}</span>
    <i class="bi bi-trash delete text-gray-500 hover:text-red-600 cursor-pointer"></i>
  </div>

</li>

    `;
}

function addTransactionDOM(id, source, amount, time) {
  if (amount > 0) {
    incomeList.innerHTML += generateTemplateInc(id, source, amount, time);
  } else {
    expenseList.innerHTML += generateTemplateExp(id, source, amount, time);
  }
}

function addTransaction(source, amount) {
  const time = new Date();
  const transaction = {
    id: Math.floor(Math.random() * 100000),
    source: source,
    amount: amount,
    time: `${time.toLocaleTimeString()} ${time.toLocaleDateString()}`,
  };
  transactions.push(transaction);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  addTransactionDOM(transaction.id, source, amount, transaction.time);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (form.source.value.trim() === '' || form.amount.value === '') {
    return alert('Please add Proper Values! ');
  }
  // console.log(form.source.value, form.amount.value);
  addTransaction(form.source.value.trim(), Number(form.amount.value));
});

// get transactions
function getTransaction() {
  transactions.forEach((transaction) => {
    if (transaction.amount > 0) {
      incomeList.innerHTML += generateTemplateInc(
        transaction.id,
        transaction.source,
        transaction.amount,
        transaction.time
      );
    } else {
      expenseList.innerHTML += generateTemplateExp(
        transaction.id,
        transaction.source,
        transaction.amount,
        transaction.time
      );
    }
  });
}


// Delete Transactions
function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => {
    return transaction.id !== id;
  });
  localStorage.setItem('transactions', JSON.stringify(transactions));
}
incomeList.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete')) {
    event.target.closest('li').remove();
    deleteTransaction(Number(event.target.closest('li').dataset.id));
    updateStatistics();
  }
});

expenseList.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete')) {
    event.target.closest('li').remove();
    deleteTransaction(Number(event.target.closest('li').dataset.id));
    updateStatistics();
  }
});

// Update Stastics
function updateStatistics() {
  const updatedIncome = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((total, transaction) => (total += transaction.amount), 0);

  const updatedExpense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((total, transaction) => (total += Math.abs(transaction.amount)), 0);

  updatedBalance = updatedIncome - updatedExpense;
  balance.textContent = updatedBalance;
  income.textContent = updatedIncome;
  expense.textContent = updatedExpense;
}
function init(){
  updateStatistics();
  getTransaction();
}
init();
// Empty String
