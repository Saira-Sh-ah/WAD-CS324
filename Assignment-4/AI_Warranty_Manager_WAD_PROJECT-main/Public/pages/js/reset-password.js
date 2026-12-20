
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("resetForm");
    const message = document.getElementById("resetMessage");

    const token = window.location.pathname.split("/").pop();

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formData = new FormData(form);

        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        const button = form.querySelector("button");
        button.disabled = true;
        message.textContent = "Updating your password...";

        try {
            const response = await fetch(
                `/api/auth/reset-password/${encodeURIComponent(token)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        password,
                        confirmPassword
                    })
                }
            );

            const result = await response.json();
            message.textContent = result.message;

            if (response.ok) {
                form.reset();

                setTimeout(() => {
                    window.location.href = "/login";
                }, 2000);
            }

        } catch (error) {
            console.error(error);
            message.textContent = "Unable to connect to the server.";
        } finally {
            button.disabled = false;
        }
    });
});
