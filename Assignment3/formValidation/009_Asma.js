//RegEX for email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//RegEX for phone no
const phonePattern = /^03[0-9]{9}$/;

//=============Event Listeners===============
//For name
const nameError = document.getElementById("nameError");
const nameInput = document.getElementById("name");
nameInput.addEventListener("blur", function () {
    console.log("Blur event is working!");

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required!";
    } else {
        nameError.textContent = "";
    }
});

//For email
const emailError = document.getElementById("emailError");
const emailInput = document.getElementById("email");
emailInput.addEventListener("blur", function () {

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required!";
    }
    else if (!emailPattern.test(emailInput.value)) {
        emailError.textContent = "Please enter a valid email address!";
    }
    else {
        emailError.textContent = "";
    }
});

//for age
const ageError = document.getElementById("ageError");
const ageInput = document.getElementById("age");
ageInput.addEventListener("blur", function () {

    if (ageInput.value.trim() === "") {
        ageError.textContent = "Age is required!";
    } else {
        ageError.textContent = "";
    }
});

//for phone
const phoneError = document.getElementById("phoneError");
const phoneInput = document.getElementById("PhoneNo");
phoneInput.addEventListener("blur", function () {

    if (phoneInput.value.trim() === "") {
        phoneError.textContent = "Phone Number is required!";
    } else {
        phoneError.textContent = "";
    }
});

//for gender
const genderError = document.getElementById("genderError");
const maleInput = document.getElementById("male");
const femaleInput = document.getElementById("female");

function checkGender() {
    if (!maleInput.checked && !femaleInput.checked) {
        genderError.textContent = "Please select your gender!";
    } else {
        genderError.textContent = "";
    }
}
maleInput.addEventListener("change", checkGender);
femaleInput.addEventListener("change", checkGender);

//for city
const cityError = document.getElementById("cityError");
const cityInput = document.getElementById("City");

cityInput.addEventListener("change", function () {

    if (cityInput.value === "") {
        cityError.textContent = "Please select your city!";
    } else {
        cityError.textContent = "";
    }
});

//for interest
const interestsError = document.getElementById("interestsError");
const interests = document.querySelectorAll('input[name="interests"]');
function checkInterests() {

    let selected = false;

    interests.forEach(function (interest) {
        if (interest.checked) {
            selected = true;
        }
    });

    if (!selected) {
        interestsError.textContent = "Please select at least one interest!";
    } else {
        interestsError.textContent = "";
    }
}
interests.forEach(function (interest) {
    interest.addEventListener("change", checkInterests);
});

//Preventing by default submission
const myForm = document.getElementById("myForm");
myForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let isValid = true;

    // Check Name
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required!";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // Check Email
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required!";
        isValid = false;
    }
    else if (!emailPattern.test(emailInput.value)) {
        emailError.textContent = "Please enter a valid email address!";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Check Age
    if (ageInput.value.trim() === "") {
        ageError.textContent = "Age is required!";
        isValid = false;
    }
    else if (Number(ageInput.value) < 18 || Number(ageInput.value) > 100) {
        ageError.textContent = "Age must be between 18 and 100!";
        isValid = false;
    } else {
        ageError.textContent = "";
    }

    // Check Phone
    if (phoneInput.value.trim() === "") {
        phoneError.textContent = "Phone Number is required!";
        isValid = false;
    }
    else if (!phonePattern.test(phoneInput.value)) {
        phoneError.textContent = "Enter a valid Pakistani phone number!";
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    // Check Gender
    checkGender();

    if (!maleInput.checked && !femaleInput.checked) {
        isValid = false;
    }

    // Check City
    if (cityInput.value === "") {
        cityError.textContent = "Please select your city!";
        isValid = false;
    } else {
        cityError.textContent = "";
    }

    //check interests
    checkInterests();
    let hasInterest = false;

    interests.forEach(function (interest) {
        if (interest.checked) {
            hasInterest = true;
        }
    });

    if (!hasInterest) {
        isValid = false;
    }

    // Final result
    if (isValid) {
        alert("Form submitted successfully!");
        myForm.submit();
    }

});

// Age Validation via blur
ageInput.addEventListener("blur", function () {

    if (ageInput.value.trim() === "") {
        ageError.textContent = "Age is required!";
    }
    else if (Number(ageInput.value) < 18 || Number(ageInput.value) > 100) {
        ageError.textContent = "Age must be between 18 and 100!";
    }
    else {
        ageError.textContent = "";
    }
});

// Phone va;idation via blur
phoneInput.addEventListener("blur", function () {

    if (phoneInput.value.trim() === "") {
        phoneError.textContent = "Phone Number is required!";
    }
    else if (!phonePattern.test(phoneInput.value)) {
        phoneError.textContent = "Enter a valid Pakistani phone number!";
    }
    else {
        phoneError.textContent = "";
    }
});

//Focus event (error appears when clicked somewhere else. disappears when clicked inside field)
nameInput.addEventListener("focus", function () {
    nameError.textContent = "";
});