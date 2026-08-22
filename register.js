// Supabase connection

const SUPABASE_URL =  "https://smyzfrrklznfgrcoxyar.supabase.co";

const SUPABASE_KEY = "sb_publishable_BAsupRnbgMmREQJykmuStg_2642lVSd";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// Register form

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();


    // Get values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check username

    if (name === "") {

        alert("Please enter username");

        return;
    }


    // Check email

    if (!email.includes("@")) {

        alert("Please enter a valid email");

        return;
    }


    // Check password

    if (password.length < 6) {

        alert("Password must contain at least 6 characters");

        return;
    }


    // Check confirm password

    if (password !== confirmPassword) {

        alert("Passwords do not match");

        return;
    }


    // Disable button

    const button = document.getElementById("registerBtn");

    button.disabled = true;

    button.textContent = "Creating account...";


    // Create Supabase account

    const { data, error } = await supabaseClient.auth.signUp({

        email: email,

        password: password,

        options: {

            data: {

                username: name

            }

        }

    });


    // Error

    if (error) {

        alert("Registration failed: " + error.message);

        button.disabled = false;

        button.textContent = "Register";

        return;
    }


    // Success

    alert("Registration successful!");

    console.log("User:", data.user);


    // Go to login

    window.location.href = "index.html";

});