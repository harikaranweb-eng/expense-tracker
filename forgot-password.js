const SUPABASE_URL = "https://smyzfrrklznfgrcoxyar.supabase.co";
const SUPABASE_KEY = "sb_publishable_BAsupRnbgMmREQJykmuStg_2642lVSd";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const forgotForm = document.getElementById("forgotForm");

forgotForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const resetBtn = document.getElementById("resetBtn");

    if (email === "") {
        alert("Please enter your email");
        return;
    }

    resetBtn.disabled = true;
    resetBtn.textContent = "Sending...";

    const { error } = await supabaseClient.auth.resetPasswordForEmail(
        email,
        {
            redirectTo: "http://127.0.0.1:5500/update-password.html"
        }
    );

    if (error) {

        alert("Failed to send reset link: " + error.message);

        resetBtn.disabled = false;
        resetBtn.textContent = "Send Reset Link";

        return;
    }

    alert("Password reset link sent! Check your email.");

    resetBtn.disabled = false;
    resetBtn.textContent = "Send Reset Link";
});