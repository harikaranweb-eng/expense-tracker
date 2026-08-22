// Supabase connection

const SUPABASE_URL = "https://smyzfrrklznfgrcoxyar.supabase.co";

const SUPABASE_KEY = "sb_publishable_BAsupRnbgMmREQJykmuStg_2642lVSd";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// Login form

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();


    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;


    // Empty fields

    if (email === "" || password === "") {

        alert("Please enter email and password");

        return;
    }


    // Login

    const button = document.getElementById("btn");

    button.disabled = true;

    button.textContent = "Logging in...";


    const { data, error } =
        await supabaseClient.auth.signInWithPassword({

            email: email,

            password: password

        });


    // Login failed

    if (error) {

        alert("Login failed: " + error.message);

        button.disabled = false;

        button.textContent = "Login";

        return;
    }


    // Login successful

    alert("Login successful!");

    console.log("User:", data.user);


    // Open expense page

    window.location.href = "expense.html";

});