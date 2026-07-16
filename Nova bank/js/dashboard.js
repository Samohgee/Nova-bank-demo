// =====================================
// NOVABANK DASHBOARD
// Part 1
// =====================================

// ---------- Load User ----------
const usernameDisplay = document.getElementById("usernameDisplay");

const savedUsername =
    localStorage.getItem("username") || "Admin";

usernameDisplay.textContent = savedUsername;

// ---------- Balance ----------

let balance =
    parseFloat(localStorage.getItem("balance"));

if (isNaN(balance)) {

    balance = 25000;

}

// ---------- Elements ----------

const balanceElement =
    document.getElementById("balance");

const addAmount =
    document.getElementById("addAmount");

const addMoneyButton =
    document.getElementById("confirmAddMoney");

const currency =
    document.getElementById("currency");

// ---------- Currency Symbols ----------

const currencySymbols = {

USD:"$",
EUR:"€",
GBP:"£",
NGN:"₦",
CAD:"C$",
AUD:"A$",
NZD:"NZ$",
JPY:"¥",
CNY:"¥",
INR:"₹",
AED:"د.إ",
SAR:"﷼",
QAR:"﷼",
KWD:"KD",
BHD:"BD",
OMR:"﷼",
CHF:"CHF",
SEK:"kr",
NOK:"kr",
DKK:"kr",
ZAR:"R",
GHS:"₵",
KES:"KSh",
EGP:"£",
MAD:"DH",
TRY:"₺",
RUB:"₽",
MXN:"$",
BRL:"R$",
ARS:"$",
CLP:"$",
COP:"$",
SGD:"S$",
MYR:"RM",
THB:"฿",
PHP:"₱",
IDR:"Rp",
VND:"₫",
KRW:"₩",
PKR:"₨"

};

// ---------- Format Money ----------

function formatMoney(amount){

    const code = currency.value;

    const symbol =
        currencySymbols[code] || "$";

    return symbol +
        Number(amount).toLocaleString(
            undefined,
            {
                minimumFractionDigits:2,
                maximumFractionDigits:2
            }
        );

}

// ---------- Update Balance ----------

function updateBalance(){

    balanceElement.textContent =
        formatMoney(balance);

    localStorage.setItem(
        "balance",
        balance
    );

}

// ---------- Add Transaction ----------

function saveTransaction(type, amount){

    const transactions =
        JSON.parse(
            localStorage.getItem("transactions")
        ) || [];

    transactions.unshift({

        date:new Date().toLocaleString(),

        type:type,

        amount:amount,

        currency:currency.value

    });

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// ---------- Add Money ----------

addMoneyButton.addEventListener(
"click",
function(){

    const amount =
        parseFloat(addAmount.value);

    if(

        isNaN(amount)

        ||

        amount <= 0

    ){

        alert("Enter a valid amount.");

        return;

    }

    balance += amount;

    updateBalance();

    saveTransaction(
        "Deposit",
        amount
    );

    alert(

        formatMoney(amount)

        +

        " added successfully."

    );

    addAmount.value = "";

});

updateBalance();
// =====================================
// NOVABANK DASHBOARD
// Part 2
// Send Money & Transactions
// =====================================

// ---------- Elements ----------

const sendMoneyBtn = document.getElementById("sendMoney");
const recipientInput = document.getElementById("recipient");
const accountInput = document.getElementById("accountNumber");
const sendAmountInput = document.getElementById("sendAmount");

const transactionTable =
    document.getElementById("transactionTable");

const activityList =
    document.getElementById("activityList");

// ---------- Render Transactions ----------

function renderTransactions(){

    if(!transactionTable) return;

    const transactions =
        JSON.parse(
            localStorage.getItem("transactions")
        ) || [];

    transactionTable.innerHTML = "";

    if(transactions.length === 0){

        transactionTable.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center;">
                No transactions yet.
            </td>
        </tr>
        `;

        return;

    }

    transactions.forEach(item=>{

        const row = document.createElement("tr");

        const symbol =
            currencySymbols[item.currency] || "$";

        row.innerHTML = `

        <td>${item.date}</td>

        <td>${item.type}</td>

        <td>${item.currency}</td>

        <td>${symbol}${Number(item.amount).toLocaleString()}</td>

        <td>
            <span class="success">
                Completed
            </span>
        </td>

        `;

        transactionTable.appendChild(row);

    });

}

// ---------- Activity Feed ----------

function renderActivity(){

    if(!activityList) return;

    const transactions =
        JSON.parse(
            localStorage.getItem("transactions")
        ) || [];

    activityList.innerHTML = "";

    transactions.slice(0,6).forEach(item=>{

        const div =
            document.createElement("div");

        div.className = "activity-item";

        const icon =
            item.type === "Deposit"
            ? "fa-plus"
            : "fa-paper-plane";

        div.innerHTML = `

        <div class="activity-left">

            <i class="fa-solid ${icon}"></i>

            <div>

                <strong>${item.type}</strong>

                <br>

                <small>${item.date}</small>

            </div>

        </div>

        <div class="activity-right">

            ${currencySymbols[item.currency] || "$"}

            ${Number(item.amount).toLocaleString()}

        </div>

        `;

        activityList.appendChild(div);

    });

}

// ---------- Send Money ----------

sendMoneyBtn.addEventListener("click",()=>{

    const recipient =
        recipientInput.value.trim();

    const account =
        accountInput.value.trim();

    const amount =
        parseFloat(sendAmountInput.value);

    if(
        recipient === "" ||
        account === "" ||
        isNaN(amount) ||
        amount <= 0
    ){

        alert("Please complete all fields.");

        return;

    }

    if(amount > balance){

        alert("Insufficient balance.");

        return;

    }

    balance -= amount;

    updateBalance();

    saveTransaction(
        "Transfer",
        amount
    );

    renderTransactions();

    renderActivity();

    alert(

        "Successfully sent "

        +

        formatMoney(amount)

        +

        " to "

        +

        recipient

    );

    recipientInput.value = "";
    accountInput.value = "";
    sendAmountInput.value = "";

});

// ---------- Initial Load ----------

renderTransactions();

renderActivity();
// =====================================
// NOVABANK DASHBOARD
// Part 3
// Chart • Dark Mode • Logout
// =====================================

// ---------- Chart ----------

const chartCanvas = document.getElementById("financeChart");

if(chartCanvas){

    new Chart(chartCanvas,{

        type:"doughnut",

        data:{

            labels:[
                "Savings",
                "Expenses",
                "Income"
            ],

            datasets:[{

                data:[55,25,20],

                backgroundColor:[
                    "#00d4ff",
                    "#ef4444",
                    "#16c784"
                ],

                borderWidth:0

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{
                        color:"#ffffff"
                    }

                }

            }

        }

    });

}

// ---------- Dark Mode ----------

const darkButton =
document.querySelector(".fa-moon");

if(darkButton){

    // Restore previous preference
    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark");

        darkButton.classList.remove("fa-moon");
        darkButton.classList.add("fa-sun");

    }

    darkButton.parentElement.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            localStorage.setItem("theme","dark");

            darkButton.classList.remove("fa-moon");
            darkButton.classList.add("fa-sun");

        }else{

            localStorage.setItem("theme","light");

            darkButton.classList.remove("fa-sun");
            darkButton.classList.add("fa-moon");

        }

    });

}

// ---------- Logout ----------

const logoutButton =
document.getElementById("logoutBtn");

if(logoutButton){

    logoutButton.addEventListener("click",()=>{

        const confirmLogout =
        confirm("Are you sure you want to logout?");

        if(confirmLogout){

            localStorage.removeItem("loggedIn");

            window.location.href="index.html";

        }

    });

}

// ---------- Login Check ----------

if(localStorage.getItem("loggedIn")!=="true"){

    window.location.href="index.html";

}

// ---------- Welcome Notification ----------

setTimeout(()=>{

    console.log(
        "Welcome to NovaBank Dashboard"
    );

},500);

// ---------- Dashboard Ready ----------

updateBalance();

renderTransactions();

renderActivity();