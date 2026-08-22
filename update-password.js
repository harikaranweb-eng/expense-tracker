const SUPABASE_URL = "https://smyzfrrklznfgrcoxyar.supabase.co";
const SUPABASE_KEY = "sb_publishable_BAsupRnbgMmREQJykmuStg_2642lVSd";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const passwordForm = document.getElementById("passwordForm");

passwordForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword.length < 6) {
        alert("Password must contain at least 6 characters");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const { error } = await supabaseClient.auth.updateUser({
        password: newPassword
    });

    if (error) {
        alert("Failed to update password: " + error.message);
        return;
    }

    alert("Password updated successfully!");

    window.location.href = "index.html";
});