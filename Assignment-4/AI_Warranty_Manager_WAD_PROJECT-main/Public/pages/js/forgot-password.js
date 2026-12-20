
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("forgotForm");
    const message = document.getElementById("forgotMessage");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const button = form.querySelector("button");
        const email = new FormData(form).get("email");

        button.disabled = true;
        message.textContent = "Sending reset email...";

        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const result = await response.json();
            message.textContent = result.message;

        } catch (error) {
            console.error(error);
            message.textContent = "Unable to contact the server.";
        } finally {
            button.disabled = false;
        }
    });
});
