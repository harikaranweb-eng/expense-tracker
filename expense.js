// ===============================
// SUPABASE CONNECTION
// ===============================

const SUPABASE_URL = "https://smyzfrrklznfgrcoxyar.supabase.co";
const SUPABASE_KEY = "sb_publishable_BAsupRnbgMmREQJykmuStg_2642lVSd";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ===============================
// PAGE ELEMENTS
// ===============================

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

const totalExpense = document.getElementById("totalExpense");
const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");

const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");


// ===============================
// CHECK LOGIN
// ===============================

async function checkUser() {

    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {

        alert("Please login first.");

        window.location.href = "login.html";

        return null;
    }

    const user = data.user;

    // Get username from registration metadata
    const username = user.user_metadata?.username;

    if (username) {
        welcomeUser.textContent = "Welcome, " + username;
    } else {
        welcomeUser.textContent = "Welcome, " + user.email;
    }

    return user;
}


// ===============================
// LOAD EXPENSES
// ===============================
async function loadExpenses() {

    const user = await checkUser();

    if (!user) {
        return;
    }

    const { data, error } = await supabaseClient
        .from("expense")
        .select("*")
        .eq("user_name", user.email)
        .order("date", { ascending: false });

    if (error) {

        console.error(error);

        alert("Could not load expenses.");

        return;
    }


    // Clear old rows
    expenseList.innerHTML = "";


    // Total values
    let incomeTotal = 0;
    let expenseTotal = 0;


    // Display data
    data.forEach(function (item) {

        const amount = Number(item.amount);


        // Check Income or Expense
        if (item.category === "Income") {

            incomeTotal += amount;

        } else {

            expenseTotal += amount;

        }


        // Create table row
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.description}</td>
            <td>${item.category}</td>
            <td>₹${amount.toFixed(2)}</td>
        `;


        expenseList.appendChild(row);

    });


    // Show Total Income
    totalIncome.textContent =
        "₹" + incomeTotal.toFixed(2);


    // Show Total Expenses
    totalExpense.textContent =
        "₹" + expenseTotal.toFixed(2);


    // Show Balance
    const balance = incomeTotal - expenseTotal;

    totalBalance.textContent =
        "₹" + balance.toFixed(2);

}

// ===============================
// ADD EXPENSE
// ===============================

expenseForm.addEventListener("submit", async function (event) {

    event.preventDefault();


    const user = await checkUser();

    if (!user) {
        return;
    }


    // Get form values

    const amount = document.getElementById("amount").value;

    const category = document.getElementById("category").value;

    const description =
        document.getElementById("description").value.trim();

    const date = document.getElementById("date").value;


    // Validate

    if (amount === "" || category === "" ||
        description === "" || date === "") {

        alert("Please fill all fields.");

        return;
    }


    // Button

    const button = document.getElementById("addExpenseBtn");

    button.disabled = true;

    button.textContent = "Adding...";


    // Insert into Supabase

    const { error } = await supabaseClient
        .from("expense")
        .insert([
            {
                user_name: user.email,
                amount: Number(amount),
                category: category,
                description: description,
                date: date
            }
        ]);


    // Error

    if (error) {

        console.error(error);

        alert("Failed to add expense: " + error.message);

        button.disabled = false;

        button.textContent = "Add Expense";

        return;
    }


    // Success

    alert("Expense added successfully!");


    // Clear form

    expenseForm.reset();


    button.disabled = false;

    button.textContent = "Add Expense";


    // Reload expenses

    loadExpenses();

});


// ===============================
// LOGOUT
// ===============================

logoutBtn.addEventListener("click", async function () {

    const { error } = await supabaseClient.auth.signOut();


    if (error) {

        alert("Logout failed: " + error.message);

        return;
    }


    alert("Logged out successfully!");

    window.location.href = "index.html";

});


// ===============================
// START
// ===============================

checkUser();

loadExpenses();