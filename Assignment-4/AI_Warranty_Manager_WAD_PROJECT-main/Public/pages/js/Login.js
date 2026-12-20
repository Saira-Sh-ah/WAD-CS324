
document.addEventListener("DOMContentLoaded", async function () {
    const loginForm = document.getElementById("loginForm");
    const message = document.getElementById("loginMessage");

    // Check whether this browser session already has a login marker.
    const sessionLogin = sessionStorage.getItem("sessionLogin");
    const rememberedLogin = localStorage.getItem("rememberedLogin");

    if (sessionLogin === "true" || rememberedLogin === "true") {
        try {
            const response = await fetch("/api/auth/me");

            if (response.ok) {
                window.location.replace("/dashboard.html");
                return;
            }

            sessionStorage.removeItem("sessionLogin");
            localStorage.removeItem("rememberedLogin");

        } catch (error) {
            console.error("Session check error:", error);
        }
    }

    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const button = loginForm.querySelector('button[type="submit"]');
        const formData = new FormData(loginForm);

        const rememberMe = formData.get("rememberMe") === "on";

        const loginData = {
            email: formData.get("email"),
            password: formData.get("password"),
            rememberMe: rememberMe
        };

        message.textContent = "Checking your login details...";
        button.disabled = true;

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            });

            const result = await response.json();

            if (!response.ok) {
                message.textContent = result.message;
                return;
            }

            // Clear previous login markers.
            sessionStorage.removeItem("sessionLogin");
            localStorage.removeItem("rememberedLogin");

            // Save the appropriate marker.
            if (rememberMe) {
                localStorage.setItem("rememberedLogin", "true");
            } else {
                sessionStorage.setItem("sessionLogin", "true");
            }

            window.location.href = "/dashboard.html";

        } catch (error) {
            console.error("Login error:", error);
            message.textContent =
                "Unable to connect to the server. Please try again.";
        } finally {
            button.disabled = false;
        }
    });
});
