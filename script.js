let expenses = [];
let total = 0;

// 🔑 PUT YOUR API KEY HERE
const API_KEY = "AIzaSyAorWMZN70QTPsqjmbreBnBXBXv9qUWkWo";

function addExpense() {
    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);

    if (title === "" || amount <= 0) {
        alert("Please enter valid data");
        return;
    }

    expenses.push({ title, amount });
    total += amount;

    document.getElementById("total").innerText = total;

    const li = document.createElement("li");
    li.innerHTML = `${title} <span>₹${amount}</span>`;
    document.getElementById("expense-list").appendChild(li);

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

async function getAIAdvice() {
    if (expenses.length === 0) {
        alert("Add some expenses first!");
        return;
    }

    const expenseText = expenses
        .map(e => `${e.title}: ₹${e.amount}`)
        .join(", ");

    const prompt = `
    My expenses are: ${expenseText}.
    Total spending is ₹${total}.
    Give short financial advice in simple words.
    `;

    document.getElementById("ai-result").innerText = "Thinking... 🤖";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                })
            }
        );

        const data = await response.json();
        const aiText = data.candidates[0].content.parts[0].text;

        document.getElementById("ai-result").innerText = aiText;

    } catch (error) {
        document.getElementById("ai-result").innerText =
            "Error getting AI advice 😓";
        console.error(error);
    }
}
