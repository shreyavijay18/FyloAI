// =========================
// PAGE LOAD
// =========================

document.addEventListener("DOMContentLoaded", function () {

    // ADD EXPENSE BUTTON

    const addButton =
        document.getElementById("addExpenseBtn");

    if (addButton) {

        addButton.addEventListener(
            "click",
            addExpense
        );

    }

    // SAVINGS CALCULATOR BUTTON

    const savingsButton =
        document.getElementById("calculateSavingsBtn");

    if (savingsButton) {

        savingsButton.addEventListener(
            "click",
            calculateSavings
        );

    }

    // DOCUMENT UPLOAD BUTTON

    const uploadButton =
        document.getElementById("uploadBtn");

    if (uploadButton) {

        uploadButton.addEventListener(
            "click",
            uploadDocument
        );

    }

});



// =========================
// ADD EXPENSE
// =========================

function addExpense() {

    const category =
        document.getElementById("expenseCategory").value;

    const name =
        document.getElementById("expenseName").value;

    const amount =
        document.getElementById("expenseAmount").value;

    // VALIDATION

    if (name === "" || amount === "") {

        alert("Please fill all expense details.");
        return;

    }

    // TABLE

    const table =
        document.getElementById("expenseTable");

    const row =
        table.insertRow();

    row.insertCell(0).innerHTML = category;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = "$" + amount;

    // AI INSIGHTS

    updateAIInsights(category, amount);

    // CLEAR INPUTS

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

}



// =========================
// AI INSIGHTS
// =========================

function updateAIInsights(category, amount) {

    const box =
        document.getElementById("aiInsights");

    amount = parseFloat(amount);

    let message =
        "Monitor your spending regularly to improve financial habits.";

    // CATEGORY ANALYSIS

    if (category === "Shopping" && amount > 100) {

        message =
            "Shopping is high. Try setting a monthly limit.";

    }

    else if (category === "Travel") {

        message =
            "Plan travel budgets early to avoid overspending.";

    }

    else if (category === "Home") {

        message =
            "Track home expenses like groceries and bills carefully.";

    }

    else if (category === "School") {

        message =
            "Create a separate fund for education expenses.";

    }

    // DISPLAY MESSAGE

    if (box) {

        box.innerHTML =
            `<p>${message}</p>`;

    }

    speakText(message);

}



// =========================
// SAVINGS CALCULATOR
// =========================

function calculateSavings() {

    const income =
        parseFloat(
            document.getElementById("monthlyIncome").value
        );

    const savings =
        parseFloat(
            document.getElementById("monthlySavings").value
        );

    const result =
        document.getElementById("savingsResult");

    // VALIDATION

    if (isNaN(income) || isNaN(savings)) {

        alert("Enter valid numbers.");
        return;

    }

    // CALCULATION

    const percent =
        ((savings / income) * 100).toFixed(1);

    let message = "";

    if (percent >= 30) {

        message =
            "Excellent savings habit.";

    }

    else if (percent >= 15) {

        message =
            "Good savings. Try to increase a bit.";

    }

    else {

        message =
            "Savings are low. Reduce expenses and save more.";

    }

    // DISPLAY RESULT

    result.innerHTML = `

        <h3>Savings Analysis</h3>

        <p>
            Rate: <b>${percent}%</b>
        </p>

        <p>${message}</p>

    `;

    speakText(message);

}



// =========================
// DOCUMENT UPLOAD
// =========================

function uploadDocument() {

    const input =
        document.getElementById("documentFile");

    const list =
        document.getElementById("documentList");

    // VALIDATION

    if (!input.files.length) {

        alert("Select a file first.");
        return;

    }

    const file =
        input.files[0];

    const name =
        file.name;

    // CREATE LIST ITEM

    const item =
        document.createElement("li");

    item.innerHTML =
        "📄 " + name;

    list.appendChild(item);

    // REMINDER

    const reminder =
        document.getElementById("documentReminder");

    if (reminder) {

        reminder.innerHTML =
            "<p>Keep documents updated and secure.</p>";

    }

    speakText("Document uploaded.");

    // CLEAR INPUT

    input.value = "";

}



// =========================
// AI CHAT
// =========================

async function sendMessage() {

    const input =
        document.getElementById("userInput").value;

    // VALIDATION

    if (input === "") {

        alert("Type a question.");
        return;

    }

    // FETCH AI RESPONSE

    const response = await fetch("/ask-ai", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: input
        })

    });

    const data =
        await response.json();

    // DISPLAY RESPONSE

    document.getElementById("response").innerHTML =

        "<b>AI:</b><br>" + data.reply;

    speakText(data.reply);

}



// =========================
// QUICK HELP DEFINITIONS
// =========================

function showHelp(topic) {

    // CLEAR ALL BOXES

    document.getElementById("savingsBox").innerHTML = "";
    document.getElementById("budgetingBox").innerHTML = "";
    document.getElementById("scamsBox").innerHTML = "";
    document.getElementById("tipsBox").innerHTML = "";



    // =========================
    // SAVINGS
    // =========================

    if (topic === "savings") {

        document.getElementById("savingsBox").innerHTML = `

            <div style="
                margin-top:15px;
                padding:20px;
                background:#eef3ff;
                border-radius:15px;
            ">

                <h3>💰 Savings</h3>

                <p>
                Savings means keeping money aside for future use instead of spending it immediately.
                </p>

                <h4>Benefits:</h4>

                <ul>
                    <li>Helps during emergencies</li>
                    <li>Useful for future goals like education or travel</li>
                    <li>Reduces financial stress</li>
                </ul>

            </div>

        `;
    }



    // =========================
    // BUDGETING
    // =========================

    else if (topic === "budgeting") {

        document.getElementById("budgetingBox").innerHTML = `

            <div style="
                margin-top:15px;
                padding:20px;
                background:#eef3ff;
                border-radius:15px;
            ">

                <h3>📊 Budgeting</h3>

                <p>
                Budgeting means planning how to spend and save your money wisely.
                </p>

                <h4>Benefits:</h4>

                <ul>
                    <li>Prevents overspending</li>
                    <li>Helps track expenses</li>
                    <li>Makes saving easier</li>
                </ul>

            </div>

        `;
    }



    // =========================
    // SCAMS
    // =========================

    else if (topic === "scams") {

        document.getElementById("scamsBox").innerHTML = `

            <div style="
                margin-top:15px;
                padding:20px;
                background:#eef3ff;
                border-radius:15px;
            ">

                <h3>🚨 Scams</h3>

                <p>
                Scams are tricks used by people to steal money or personal information.
                </p>

                <h4>Examples:</h4>

                <ul>
                    <li>Fake calls asking for bank details</li>
                    <li>Fraud websites</li>
                    <li>Fake investment offers</li>
                </ul>

                <h4>How to stay safe:</h4>

                <ul>
                    <li>Never share passwords or OTPs</li>
                    <li>Check website authenticity</li>
                    <li>Avoid suspicious links</li>
                </ul>

            </div>

        `;
    }



    // =========================
    // FINANCE TIPS
    // =========================

    else if (topic === "tips") {

        document.getElementById("tipsBox").innerHTML = `

            <div style="
                margin-top:15px;
                padding:20px;
                background:#eef3ff;
                border-radius:15px;
            ">

                <h3>💡 Finance Tips</h3>

                <p>
                Finance tips are smart suggestions to manage money better.
                </p>

                <h4>Examples:</h4>

                <ul>
                    <li>Save a small amount every month</li>
                    <li>Avoid unnecessary shopping</li>
                    <li>Track daily expenses</li>
                    <li>Compare prices before buying</li>
                </ul>

                <h4>Benefits:</h4>

                <ul>
                    <li>Better money control</li>
                    <li>More savings</li>
                    <li>Less financial stress</li>
                </ul>

            </div>

        `;
    }

}



// =========================
// VOICE INPUT
// =========================

function startListening() {

    // CHECK SUPPORT

    if (!("webkitSpeechRecognition" in window)) {

        alert("Speech not supported.");
        return;

    }

    const recognition =
        new webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function (event) {

        const text =
            event.results[0][0].transcript;

        // EXPENSE PAGE

        const expense =
            document.getElementById("expenseName");

        // EDUCATION PAGE

        const chat =
            document.getElementById("userInput");

        // FILL INPUT

        if (expense) {

            expense.value = text;

        }

        else if (chat) {

            chat.value = text;

        }

    };

    recognition.onerror = function () {

        alert("Voice error.");

    };

}



// =========================
// TEXT TO SPEECH
// =========================

function speakText(text) {

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    window.speechSynthesis.speak(speech);

}