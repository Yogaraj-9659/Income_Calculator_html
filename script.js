const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInputs = document.querySelectorAll("input[name='type']");
const transactionList = document.getElementById("transaction-list");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const netBalanceEl = document.getElementById("net-balance");
const filterInputs = document.querySelectorAll("input[name='filter']");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateOverview() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  totalIncomeEl.textContent = "₹" + income;
  totalExpenseEl.textContent = "₹" + expense;
  netBalanceEl.textContent = "₹" + (income - expense);
}

function renderTransactions() {
  transactionList.innerHTML = "";
  const selectedFilter = document.querySelector("input[name='filter']:checked").value;

  transactions
    .filter(t => selectedFilter === "all" || t.type === selectedFilter)
    .forEach((t, index) => {
      const li = document.createElement("li");
      li.classList.add(t.type);

      li.innerHTML = `
        <span>${t.description} - ₹${t.amount}</span>
        <div class="actions">
          <button onclick="editTransaction(${index})">Edit</button>
          <button onclick="deleteTransaction(${index})">Delete</button>
        </div>
      `;

      transactionList.appendChild(li);
    });

  updateOverview();
}


function addTransaction(description, amount, type) {
  transactions.push({ description, amount, type });
  saveToLocalStorage();
  renderTransactions();
}


function editTransaction(index) {
  const t = transactions[index];
  descriptionInput.value = t.description;
  amountInput.value = t.amount;
  document.querySelector(`input[name='type'][value='${t.type}']`).checked = true;


  transactions.splice(index, 1);
  saveToLocalStorage();
  renderTransactions();
}


function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveToLocalStorage();
  renderTransactions();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = +amountInput.value;
  const type = [...typeInputs].find(input => input.checked).value;

  if (description === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter valid description and amount.");
    return;
  }

  addTransaction(description, amount, type);
  form.reset();
});


filterInputs.forEach(input => {
  input.addEventListener("change", renderTransactions);
});

renderTransactions();
