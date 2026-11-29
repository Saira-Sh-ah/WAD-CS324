var inputDetails = [
    {
        image: "FullName.png",
        alt: "Profile-Image",
        type: "text",
        name: "Name",
        placeholder: "Full Name"
    },
    {
        image: "email.png",
        alt: "Mail-Image",
        type: "email",
        name: "Email",
        placeholder: "Email"
    },
    {
        image: "security.png",
        alt: "Lock-Image",
        type: "password",
        name: "Password",
        placeholder: "Password"
    },
    {
        image: "security.png",
        alt: "LockAgain-Image",
        type: "password",
        name: "Confirm-Password",
        placeholder: "Confirm Password"
    }
];

document.addEventListener("DOMContentLoaded", function () {

    var container = document.getElementById("inputContainer");

    inputDetails.forEach(function (item) {

        var div = document.createElement("div");
        div.className = "input-box";

        var img = document.createElement("img");
        img.src = "../../assets/images/" + item.image;
        img.alt = item.alt;

        var input = document.createElement("input");
        input.type = item.type;
        input.name = item.name;
        input.placeholder = item.placeholder;

        div.appendChild(img);
        div.appendChild(input);

        container.appendChild(div);
    });

});