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
    const convertedExpenseAmount = Number(expenseAmount);

    const categoryElement = document.querySelector('#category')
    const expenseCategory = categoryElement.value

    if(expenseName === '' || expenseAmount === '' || expenseAmount <= 0 || Number.isNaN(convertedExpenseAmount)) {
        return
    }


    expenseNameElement.value = ''
    expenseAmountElement.value = ''

    const expense = {
        name: expenseName,
        amount: convertedExpenseAmount,
        category: expenseCategory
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
    const selectedCategory = dropdownElement.value;
    const filteredExpenses = selectedCategory === 'all' ? expenses : expenses.filter(expense => {
        return expense.category.toLowerCase() === selectedCategory;
    })


    calculateTotalExpense();
    const displayElement = document.querySelector('#expense-display-card')
    let displayString = '';

    for(let i = 0; i < filteredExpenses.length; i++) {
        displayString += `
        name: ${filteredExpenses[i].name}, amount: ${filteredExpenses[i].amount},
        category: ${filteredExpenses[i].category}
        <button onclick="editExpense(${expenses.indexOf(filteredExpenses[i])})">Edit Expense</button><button onclick="deleteExpense(${expenses.indexOf(filteredExpenses[i])})">Delete</button><br>
        `
    }
    displayElement.innerHTML = displayString

    
}


function calculateTotalExpense() {
    const totalExpenseSpan = document.querySelector('#total-expense-span')
    const totalCategoryExpenseSpan = document.querySelector('#category-total-span')
    const categoryName = document.querySelector('#category-name-span')


    let total = 0;
    expenses.forEach(expense => {
        let converedAmount = expense.amount
        total += converedAmount
    });
    totalExpenseSpan.innerHTML = total


    const selectedCategory = dropdownElement.value;
    let filteredTotal = 0
    const filteredExpenses = selectedCategory === 'all' ? expenses : expenses.filter(expense => {
        return expense.category.toLowerCase() === selectedCategory;
    })
    filteredExpenses.forEach(expense => {
        filteredTotal += expense.amount
    })
    totalCategoryExpenseSpan.innerHTML = filteredTotal
    categoryName.innerHTML = selectedCategory === 'all' ? 'All categories' : selectedCategory

}


function editExpense(index) {
    let editingAmount = expenses[index]
    let newName = prompt(`Enter new expense name(replace ${expenses[index].name}): `)
    let newAmount = prompt(`Enter new expense amount(replace ${expenses[index].amount}): `)
    
    if(newName === null || newAmount === null) {
        return
    }
    //both prompt asks for new value
    editingAmount.name = newName
    editingAmount.amount = newAmount
    displayExpenses();
}


const dropdownElement = document.querySelector('#filter-category')
addEventListener('change', () => {
    displayExpenses()
    //console.log(dropdownElement.value)
})


displayExpenses();