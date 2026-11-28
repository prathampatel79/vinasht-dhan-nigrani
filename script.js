const savedExpenses = localStorage.getItem('expenses');


const expenses = savedExpenses === null ? [] : JSON.parse(savedExpenses);


function saveExpenses() {
    localStorage.setItem('expenses',JSON.stringify(expenses))
}


function addExpense() {
    const expenseNameElement = document.querySelector('#expense-name')
    const expenseName = expenseNameElement.value.trim();

    const expenseAmountElement = document.querySelector('#expense-amount')
    const expenseAmount = expenseAmountElement.value;
    const convertExpenseAmount = Number(expenseAmount);


    if(expenseName === '' || expenseAmount === '' || expenseAmount <= 0 || Number.isNaN(convertExpenseAmount)) {
        return
    }


    expenseNameElement.value = ''
    expenseAmountElement.value = ''

    const expense = {
        name: expenseName,
        amount: convertExpenseAmount
    };
    expenses.push(expense)

    displayExpenses();
    calculateTotalExpense();
    saveExpenses();
}


function deleteExpense(index) {
    expenses.splice(index, 1)
    displayExpenses();   
    saveExpenses(); 
}


function displayExpenses() {
    calculateTotalExpense();
    const displayElement = document.querySelector('#expense-display-card')
    let displayString = '';

    for(let i = 0; i < expenses.length; i++) {
        displayString += `name: ${expenses[i].name}, amount: ${expenses[i].amount}
        <button onclick="editExpense(${i})">Edit Expense</button><button onclick="deleteExpense(${i})">Delete</button><br>
        `
    }
    displayElement.innerHTML = displayString
}


function calculateTotalExpense() {
    const totalExpenseElement = document.querySelector('#total-expense')
    let total = 0;
    expenses.forEach(expense => {
        let converedAmount = Number(expense.amount)
        total += converedAmount
    });

    totalExpenseElement.innerHTML = `Total amount: ₹${total}`

}


function editExpense(index) {
    let editingAmount = expenses[index]
    let newName = prompt("Enter new expense name: ")
    let newAmount = prompt("Enter new expense amount: ")
    
    if(newName === null || newAmount === null) {
        return
    }
//both prompt asks for new value
    editingAmount.name = newName
    editingAmount.amount = newAmount
    displayExpenses();
}


displayExpenses();