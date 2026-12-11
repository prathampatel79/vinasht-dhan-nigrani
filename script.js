const savedExpenses = localStorage.getItem('expenses');

const dropdownElement = document.querySelector('#filter-category');

dropdownElement.addEventListener('change', () => {
    displayExpenses();
});


const searchExpenseElement = document.querySelector('#search-expense')
searchExpenseElement.addEventListener('input', () => {
    displayExpenses();
});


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
    console.log('New expense:', expense);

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
    const selectedCategory = dropdownElement.value.toLowerCase();
    console.log('Selected:', selectedCategory);
    console.log('Stored categories:', expenses.map(expense => expense.category));

    const filteredExpenses = selectedCategory === 'all' ? expenses : expenses.filter(expense => {
        return expense.category.toLowerCase() === selectedCategory;
    })

    const searchExpense = searchExpenseElement.value.trim().toLowerCase()

    let searchedExpenses =
    filteredExpenses.filter(expense => {
        return expense.name.toLowerCase().includes(searchExpense)
    })

    

    calculateTotalExpense();
    const displayElement = document.querySelector('#expense-display-card')
    let displayString = '';

    for(let i = 0; i < searchedExpenses.length; i++) {
        displayString += `
        name: ${searchedExpenses[i].name}, amount: ${searchedExpenses[i].amount},
        category: ${searchedExpenses[i].category}
        <button onclick="editExpense(${expenses.indexOf(searchedExpenses[i])})">Edit Expense</button><button onclick="deleteExpense(${expenses.indexOf(searchedExpenses[i])})">Delete</button><br>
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


    const selectedCategory = dropdownElement.value.toLowerCase();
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
    let editingAmount = expenses[index];

    let newName = prompt(`Enter new expense name (replace ${editingAmount.name}):`);
    let newAmountInput = prompt(`Enter new expense amount (replace ${editingAmount.amount}):`);

    // Check if user cancelled
    if (newName === null || newAmountInput === null) {
        return;
    }

    newName = newName.trim();
    let newAmount = Number(newAmountInput);

    // Validate inputs
    if (
        newName === '' ||
        newAmountInput.trim() === '' ||
        !Number.isFinite(newAmount) ||
        newAmount <= 0
    ) {
        alert('Please enter a valid name and amount.');
        return;
    }

    // Update expense
    editingAmount.name = newName;
    editingAmount.amount = newAmount;

    saveExpenses();
    displayExpenses();
}


displayExpenses();