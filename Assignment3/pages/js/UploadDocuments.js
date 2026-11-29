document.addEventListener("DOMContentLoaded", function () {

    // Select document input once
    let documentInput = document.getElementById("document");

    // Upload Document
    let uploadForm = document.getElementById("upload-form");

    uploadForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let selectedDocument = documentInput.files[0];

        if (selectedDocument) {
            alert("Document selected: " + selectedDocument.name);

            // Display the document in Uploaded Documents section
            let documentList = document.getElementById("uploaded-document-list");

            let documentCard = document.createElement("div");
            documentCard.className = "document-card";

            let documentName = document.createElement("p");
            documentName.textContent = selectedDocument.name;

            documentCard.appendChild(documentName);
            documentList.appendChild(documentCard);
        }
        else {
            alert("Please select a document first!");
        }

    });

    // View Document
    let viewButton = document.querySelector(".view-button");

    viewButton.addEventListener("click", function () {

        let selectedDocument = documentInput.files[0]; //files contains the files selected by the user. [0] accesses the first selected file.

        if (selectedDocument) {
            let documentURL = URL.createObjectURL(selectedDocument); //URL.createObjectURL() creates a temporary URL that allows the browser to access the selected file.
            window.open(documentURL); //window.open() opens that temporary URL in a new browser tab/window.
        }
        else {
            alert("Please select a document first!");
        }

    });

    // Save Product
let productForm = document.getElementById("product-form");

productForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let selectedDocument = documentInput.files[0];

    let saveMessage = document.getElementById("save-message");

    if (selectedDocument) {

        // Display document in Uploaded Documents section
        let documentList = document.getElementById("uploaded-document-list");

        let documentCard = document.createElement("div");
        documentCard.className = "document-card";

        let documentName = document.createElement("p");
        documentName.textContent = selectedDocument.name;

        documentCard.appendChild(documentName);
        documentList.appendChild(documentCard);

        // Show success message
        saveMessage.textContent = "✓ Product details saved successfully!";
        saveMessage.style.color = "green";

        // Clear selected document
        documentInput.value = "";

    }
    else {
        saveMessage.textContent = "Please upload a document first!     ";
        saveMessage.style.color = "red";
    }

});
    // Information of extraction fields
    let extractionFields = [
        {
            label: "Product Name",
            id: "product-name",
            name: "product-name",
            type: "text"
        },
        {
            label: "Price",
            id: "price",
            name: "price",
            type: "number",
            min: "0",
            step: "10"
        },
        {
            label: "Brand / Model",
            id: "model",
            name: "brand-model",
            type: "text"
        },
        {
            label: "Seller Name",
            id: "seller-name",
            name: "seller-name",
            type: "text"
        },
        {
            label: "Product ID",
            id: "product-id",
            name: "product-id",
            type: "text"
        },
        {
            label: "Warranty Period",
            id: "warranty-period",
            name: "warranty-period",
            type: "text",
            placeholder: "e.g. 2 years"
        },
        {
            label: "Purchase Date",
            id: "purchase-date",
            name: "purchase-date",
            type: "date"
        },
        {
            label: "Warranty Expiration Date",
            id: "expiry-date",
            name: "expiry-date",
            type: "date"
        }
    ];

    let extractionContainer = document.getElementById("extraction-field");

    // Generate all form fields
    extractionFields.forEach(function (field) {

        // Create field group
        let div = document.createElement("div");
        div.className = "field-group";

        let label = document.createElement("label");
        label.textContent = field.label;
        label.htmlFor = field.id;

        let input = document.createElement("input");
        input.type = field.type;
        input.id = field.id;
        input.name = field.name;

        if (field.placeholder) {
            input.placeholder = field.placeholder;
        }

        if (field.min) {
            input.min = field.min;
        }

        if (field.step) {
            input.step = field.step;
        }

        div.appendChild(label);
        div.appendChild(input);

        extractionContainer.appendChild(div);
    });

    //=============Social Media Icons=========================

    var socialLinks = [
        {
            href: "https://www.facebook.com",
            image: "facebook.png",
            alt: "Facebook-Image",
        },
        {
            href: "https://www.twitter.com",
            image: "twitter.png",
            alt: "Twitter-Image",
        },
        {
            href: "https://www.instagram.com",
            image: "instagram.png",
            alt: "Instagram-Image",
        },
        {
            href: "https://www.youtube.com",
            image: "youtube.png",
            alt: "YouTube-Image",
        }
    ];

    var container = document.getElementById("socialIcons");

    socialLinks.forEach(function (social) {

        // Creating anchor
        var a = document.createElement("a");
        a.href = social.href;
        a.target = "_blank";

        // Creating image
        var img = document.createElement("img");
        img.src = "../../assets/images/" + social.image;
        img.alt = social.alt;

        // Adding image inside anchor
        a.appendChild(img);

        // Adding anchor inside main container
        container.appendChild(a);

    });

});