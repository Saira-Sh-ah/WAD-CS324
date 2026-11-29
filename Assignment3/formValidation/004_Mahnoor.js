const form=document.getElementById("hunterForm");
const hunterName = document.getElementById("hunterName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const level = document.getElementById("level");
const rank = document.getElementById("rank");
const guild = document.getElementById("guild");
const awakened = document.getElementById("awakened");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const ageError = document.getElementById("ageError");
const levelError = document.getElementById("levelError");
const rankError = document.getElementById("rankError");
const classError = document.getElementById("classError");
const awakenedError = document.getElementById("awakenedError");
const guildError = document.getElementById("guildError");

const successMessage = document.getElementById("successMessage");

//Regular Expression
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^03[0-9]{9}$/;
//display error function
function showError(input, errorElement, message){
    errorElement.textContent=message;
    input.classList.add("invalid");
}
//clear error function
function clearError(input, errorElement){
    errorElement.textContent="";
    input.classList.remove("invalid");
}
//hunte name validation
function validateName(){
    if (hunterName.value.trim() === "") {
        showError(hunterName, nameError, "Please enter your hunter name.");
        return false;
    }
    clearError(hunterName, nameError);
    return true;
}

//email validation
function validateEmail() {
    if (email.value.trim() === "") {
        showError(email, emailError, "Please enter your email.");
        return false;
    }

    if (!emailPattern.test(email.value.trim())) {
        showError(email, emailError, "Please enter a valid email address.");
        return false;
    }

    clearError(email, emailError);
    return true;
}
//validate Contact Number
function validatePhone() {
    if (phone.value.trim() === "") {
        showError(phone, phoneError, "Please enter your contact number.");
        return false;
    }

    if (!phonePattern.test(phone.value.trim())) {
        showError(phone, phoneError, "Enter a valid number, e.g. 03001234567.");
        return false;
    }

    clearError(phone, phoneError);
    return true;
}


//validate Age
function validateAge() {
    if (age.value.trim() === "") {
        showError(age, ageError, "Please enter your age.");
        return false;
    }

    if (Number(age.value) < 13 || Number(age.value) > 100) {
        showError(age, ageError, "Age must be between 13 and 100.");
        return false;
    }

    clearError(age, ageError);
    return true;
}


//validate Hunter Level
function validateLevel() {
    if (level.value.trim() === "") {
        showError(level, levelError, "Please enter your hunter level.");
        return false;
    }

    if (!Number.isInteger(Number(level.value)) ||
        Number(level.value) < 1 || Number(level.value) > 100) {
        showError(level, levelError, "Level must be a whole number between 1 and 100.");
        return false;
    }

    clearError(level, levelError);
    return true;
}


// Validate Hunter Rank
function validateRank() {
    if (rank.value === "") {
        showError(rank, rankError, "Please select your hunter rank.");
        return false;
    }

    clearError(rank, rankError);
    return true;
}
//Validate Hunter Class
function validateClass() {
    const selectedClass = document.querySelector('input[name="hunterClass"]:checked');

    if (selectedClass === null) {
        classError.textContent = "Please select your hunter class.";
        return false;
    }

    classError.textContent = "";
    return true;
}


//validate Awakening Checkbox
function validateAwakened() {
    if (!awakened.checked) {
        showError(awakened, awakenedError, "Please confirm your awakening.");
        return false;
    }

    clearError(awakened, awakenedError);
    return true;
}


//validate Guild Name
function validateGuild() {
    if (guild.value.trim() === "") {
        showError(guild, guildError, "Please enter your guild name.");
        return false;
    }

    clearError(guild, guildError);
    return true;
}
//focus event listeners
const allFields=[hunterName, email, phone, age, level, rank, guild];
allFields.forEach(function(field){
    field.addEventListener("focus", function(){
        field.classList.add("focused")
    });
    field.addEventListener("blur", function(){
        field.classList.remove("focused");
    });
});

hunterName.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
age.addEventListener("blur", validateAge);
level.addEventListener("blur", validateLevel);
rank.addEventListener("blur", validateRank);
guild.addEventListener("blur", validateGuild);

//change event listener
rank.addEventListener("change", validateRank);
awakened.addEventListener("change", validateAwakened);
document.querySelectorAll('input[name="hunterClass"]').forEach(function(radio){
    radio.addEventListener("change", validateClass);
});

//form submissiomn
form.addEventListener("submit", function(event){
    event.preventDefault();
    let isValid=true;
     if (!validateName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validatePhone()) isValid = false;
    if (!validateAge()) isValid = false;
    if (!validateLevel()) isValid = false;
    if (!validateRank()) isValid = false;
    if (!validateClass()) isValid = false;
    if (!validateAwakened()) isValid = false;
    if (!validateGuild()) isValid = false;

    if(isValid){
        successMessage.textContent="Registration Successful!! Welcome, Hunter.";
        alert("Hunter registration successful!");
    }
    else{
        successMessage.textContent="";
        alert("Please correct the error in the form!");
    }
});