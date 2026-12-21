
document.addEventListener("DOMContentLoaded", function () {

    const logoutButton = document.getElementById("confirmLogout");
    const cancelButton = document.getElementById("cancelLogout");
    const message = document.getElementById("logoutMessage");

    // CONFIRM LOGOUT
    logoutButton.addEventListener("click", async function () {

        logoutButton.disabled = true;
        message.textContent = "Logging you out...";

        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "same-origin"
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Logout failed.");
            }

            // Clear Remember Me and temporary login markers.
            sessionStorage.removeItem("sessionLogin");
            localStorage.removeItem("rememberedLogin");

            message.textContent = "You have successfully logged out!";

            // Redirect to homepage.
            window.location.replace("/");

        } catch (error) {

            console.error("Logout error:", error);

            message.textContent =
                error.message || "Unable to log out. Please try again.";

            logoutButton.disabled = false;
        }
    });

    // CANCEL LOGOUT
    cancelButton.addEventListener("click", function () {
        window.location.replace("/dashboard.html");
    });

});
