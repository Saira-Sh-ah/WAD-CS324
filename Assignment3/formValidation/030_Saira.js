
window.addEventListener("load", function () {
    // Get HTML elements
    const form = document.querySelector("#productForm");
    const customerName = document.querySelector("#customerName");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const productName = document.querySelector("#productName");
    const price = document.querySelector("#price");
    const category = document.querySelector("#category");
    const terms = document.querySelector("#terms");

    const successMessage = document.querySelector("#successMessage");
    // =====================================
    // FOCUS AND BLUR EVENTS
    // =====================================
    function setBackground(e) {
        if (e.type == "focus") {
            e.target.style.backgroundColor = "#5e324e";
        }
        else if (e.type == "blur") {
            e.target.style.backgroundColor = "white";
        }

    }
    const fields = document.querySelectorAll(
        'input[type="text"], input[type="email"], input[type="number"], select'
    );
    for (let field of fields) {
        field.addEventListener("focus", setBackground);
        field.addEventListener("blur", setBackground);
    }
    // =====================================
    // REGULAR EXPRESSIONS
    // =====================================
    const namePattern = /^[A-Za-z ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phonePattern = /^03\d{9}$/;
    // =====================================
    // error and clear functions
    // =====================================
    function showError(input, errorId, message) {
     input.classList.add("error");
        document.querySelector("#" + errorId).textContent = message;
    }
    function clearError(input, errorId) {
        input.classList.remove("error");
        document.querySelector("#" + errorId).textContent = "";
    }
    // =====================================
    // customer name validatins/////
    function validateName() {
        let value = customerName.value.trim();
        if (value == "") {
            showError(customerName, "customerNameError",
                "Customer name is required.");
            return false;
        }
        else if (!namePattern.test(value)) {
            showError(customerName, "customerNameError",
                "Enter a valid name using letters only.");
            return false;
        }
        clearError(customerName, "customerNameError");
        return true;
    }
    // =====================================
    // email validationn
    function validateEmail() {
        let value = email.value.trim();
        if (value == "") {
            showError(email, "emailError",
                "Email address is required.");
            return false;
        }
        else if (!emailPattern.test(value)) {
            showError(email, "emailError",
                "Enter a valid email address.");
            return false;
        }
        clearError(email, "emailError");
        return true;
    }
    // =====================================
    // phone valdationsss
    // =====================================
    function validatePhone() {
        let value = phone.value.trim();
        if (value == "") {
            showError(phone, "phoneError",
                "Phone number is required.");
            return false;
        }
        else if (!phonePattern.test(value)) {
            showError(phone, "phoneError",
                "Enter a valid number (03XXXXXXXXX).");
            return false;
        }
        clearError(phone, "phoneError");
        return true;
    }
    // product name validationsssss
    // =====================================
    function validateProduct() {
        let value = productName.value.trim();
        if (value == "") {
            showError(productName, "productNameError",
                "Product name is required.");
            return false;
        }
        clearError(productName, "productNameError");
        return true;
    }
    // =====================================
    // number validations
    // =====================================
    function isNumeric(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
    }
    function validatePrice() {
        let value = price.value;
        if (value.trim() == "") {
            showError(price, "priceError",
                "Purchase price is required.");
            return false;
        }
        else if (!isNumeric(value) || Number(value) <= 0) {
            showError(price, "priceError",
                "Enter a valid positive price.");

            return false;
        }
        clearError(price, "priceError");
        return true;
    }
    // =====================================
    // category validations
    // =====================================
    function validateCategory() {
        if (category.value == "") {
            showError(category, "categoryError",
                "Please select a category.");
            return false;
        }
        clearError(category, "categoryError");
        return true;
    }
    // =====================================
    // radio buttons validations
    // =====================================
    function validateWarranty() {
        const radios = document.querySelectorAll(
            'input[name="warranty"]'
        );
        let selected = false;
        for (let radio of radios) {
            if (radio.checked) {
                selected = true;
            }
        }
        let error = document.querySelector("#warrantyError");
        if (!selected) {
            error.textContent = "Please select warranty duration.";
            return false;
        }
        error.textContent = "";
        return true;
    }
    // =====================================
    // checkbox validations
    // =====================================
    function validateTerms() {
        let error = document.querySelector("#termsError");
        if (!terms.checked) {
            error.textContent = "Please accept the terms and conditions.";
            return false;
        }
        error.textContent = "";
        return true;
    }
    // =====================================
    // blur events
    // =====================================
    customerName.addEventListener("blur", validateName);
    email.addEventListener("blur", validateEmail);
    phone.addEventListener("blur", validatePhone);
    productName.addEventListener("blur", validateProduct);
    price.addEventListener("blur", validatePrice);
    // =====================================
    // change events
    // =====================================
    category.addEventListener("change", validateCategory);
    const warrantyRadios = document.querySelectorAll(
        'input[name="warranty"]'
    );
    for (let radio of warrantyRadios) {
        radio.addEventListener("change", validateWarranty);
    }
    terms.addEventListener("change", validateTerms);
    // =====================================
    // form submittion
    // =====================================
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let nameValid = validateName();
        let emailValid = validateEmail();
        let phoneValid = validatePhone();
        let productValid = validateProduct();
        let priceValid = validatePrice();
        let categoryValid = validateCategory();
        let warrantyValid = validateWarranty();
        let termsValid = validateTerms();
        if (
            nameValid &&
            emailValid &&
            phoneValid &&
            productValid &&
            priceValid &&
            categoryValid &&
            warrantyValid &&
            termsValid
        ) {      alert("Product registered successfully!");
            successMessage.textContent =
                "Your product has been registered successfully!";

            form.reset();

            for (let field of fields) {
                field.classList.remove("error");
                field.style.backgroundColor = "white";
            }
        }
        else {  alert("Please correct all errors before submitting.");
            successMessage.textContent = "";

        }

    });

});
