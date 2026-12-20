
var inputDetails = [
    {
        image: "FullName.png",
        alt: "Profile",
        type: "text",
        name: "name",
        placeholder: "Full Name"
    },
    {
        image: "email.png",
        alt: "Email",
        type: "email",
        name: "email",
        placeholder: "Email"
    },
    {
        image: "security.png",
        alt: "Password",
        type: "password",
        name: "password",
        placeholder: "Password"
    },
    {
        image: "security.png",
        alt: "Confirm Password",
        type: "password",
        name: "confirmPassword",
        placeholder: "Confirm Password"
    }
];


document.addEventListener("DOMContentLoaded", function () {

    var container = document.getElementById("inputContainer");
    var signupForm = document.getElementById("signupForm");
    var message = document.getElementById("signupMessage");

    // Generate input fields
    inputDetails.forEach(function (item) {

        var div = document.createElement("div");
        div.className = "input-box";

        var img = document.createElement("img");
        img.src = "/assets/images/" + item.image;
        img.alt = item.alt;

        var input = document.createElement("input");
        input.type = item.type;
        input.name = item.name;
        input.placeholder = item.placeholder;
        input.required = true;

        if (item.name === "password" ||
            item.name === "confirmPassword") {
            input.minLength = 8;
        }

        div.appendChild(img);
        div.appendChild(input);

        container.appendChild(div);

    });


    // Handle Signup
    signupForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        message.textContent = "Creating your account...";

        var formData = new FormData(signupForm);

        var userData = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            confirmPassword: formData.get("confirmPassword")
        };

        try {

            var response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            var result = await response.json();

            if (response.ok) {

                message.textContent = result.message;

                signupForm.reset();

                alert("Account created successfully!");

                window.location.href = "/login";

            } else {

                message.textContent = result.message;

            }

        } catch (error) {

            console.error("Signup error:", error);

            message.textContent =
                "Unable to connect to the server. Please try again.";

        }

    });

});
