
document.addEventListener("DOMContentLoaded", () => {

    const addBtn = document.getElementById("addExpenseBtn");
    const desc = document.getElementById("desc");
    const amount = document.getElementById("amount");
    const date = document.getElementById("date");
    const category = document.getElementById("category");

    const totalExpenseEl = document.getElementById("totalExpense");
    const dailyAverageEl = document.getElementById("dailyAverage");
    const categoryCountEl = document.getElementById("categoryCount");

    let expenses = [];

    addBtn.addEventListener("click", () => {

        if (!desc.value || !amount.value || !date.value) {
            alert("Please fill all fields");
            return;
        }

        expenses.push({
            amount: Number(amount.value),
            category: category.value
        });

        updateSummary();

        desc.value = "";
        amount.value = "";
        date.value = "";
        category.selectedIndex = 0;
    });

    function updateSummary() {
        let total = expenses.reduce((sum, e) => sum + e.amount, 0);
        totalExpenseEl.textContent = "₹" + total;

        let avg = expenses.length ? Math.round(total / expenses.length) : 0;
        dailyAverageEl.textContent = "₹" + avg;

        let categories = new Set(expenses.map(e => e.category));
        categoryCountEl.textContent = categories.size;
    }
});
