let expenses = [];
let chart;

function addExpense() {
    let desc = document.getElementById("desc").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;

    if (!desc || !amount) {
        alert("Enter valid details");
        return;
    }

    let expense = { desc, amount, category };
    expenses.push(expense);

    displayExpenses();
    calculateTotal();
    generateChart();

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}
function displayExpenses() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    expenses.forEach(e => {
        let li = document.createElement("li");
        li.innerText = `${e.desc} - ₹${e.amount} (${e.category})`;
        list.appendChild(li);
    });
}

function calculateTotal() {
    let total = expenses.reduce((sum, e) => sum + e.amount, 0);
    document.getElementById("total").innerText = "Total: ₹" + total;

    let suggestion = "";
    if (total > 5000) {
        suggestion = "⚠️ Try to reduce unnecessary expenses!";
    } else {
        suggestion = "✅ Good savings habit!";
    }

    document.getElementById("suggestion").innerText = suggestion;
}
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Monthly Expense Report", 20, 20);

    let y = 40;

    doc.setFontSize(12);
    doc.text("Expense Details:", 20, y);
    y += 10;

    // ✅ USING REAL USER DATA
    expenses.forEach((exp, index) => {
        doc.text(
            `${index + 1}. ${exp.desc} - ₹${exp.amount} (${exp.category})`,
            20,
            y
        );
        y += 10;
    });

    y += 10;

    // Total
    let total = expenses.reduce((sum, e) => sum + e.amount, 0);
    doc.text(`Total Expense: ₹${total}`, 20, y);

    y += 20;
    // ✅ Credit Section (Your requirement)
    doc.setFontSize(11);
    doc.text("Created By: @Aditya Yadav", 20, y);
    y += 10;

    doc.text("Skills: HTML, CSS, JavaScript, UI Design, glass Effects", 20, y);
    y += 8;

    doc.text("Idea Credits: @Aditya Yadav & @Sravani Koneti", 20, y);

    // Save PDF
    doc.save("expense-report.pdf");
}


function generateChart() {
    let categories = {};
    
    expenses.forEach(e => {
        categories[e.category] = (categories[e.category] || 0) + e.amount;
    });

    let labels = Object.keys(categories);
    let data = Object.values(categories);

    let ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Expenses",
                data: data
            }]
        }
    });
}