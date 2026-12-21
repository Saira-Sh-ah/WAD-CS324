
document.addEventListener("DOMContentLoaded", function () {

    // ====================================================
    // 1. GET HTML ELEMENTS
    // ====================================================

    const documentInput = document.getElementById("document");

    const uploadForm = document.getElementById("upload-form");

    const productForm = document.getElementById("product-form");

    const uploadMessage = document.getElementById("upload-message");

    const saveMessage = document.getElementById("save-message");

    const documentList = document.getElementById("uploaded-document-list");

    const submitButton = document.getElementById("submit-button");

    const saveButton = document.getElementById("save-button");

    const cancelButton = document.getElementById("cancel-button");

    const viewButton = document.querySelector(".view-button");

    const extractionContainer = document.getElementById("extraction-field");

    // Store the selected document temporarily.
    let selectedDocument = null;

    // Store the temporary preview URL.
    let documentURL = null;


    // ====================================================
    // 2. CREATE EXTRACTION FIELDS
    // ====================================================

    const extractionFields = [

        {
            label: "Product Name",
            id: "product-name",
            name: "productName",
            type: "text"
        },

        {
            label: "Price",
            id: "price",
            name: "price",
            type: "number",
            min: "0",
            step: "any"
        },

        {
            label: "Brand / Model",
            id: "model",
            name: "brandModel",
            type: "text"
        },

        {
            label: "Seller Name",
            id: "seller-name",
            name: "sellerName",
            type: "text"
        },

        {
            label: "Product ID",
            id: "product-id",
            name: "productId",
            type: "text"
        },

        {
            label: "Warranty Period",
            id: "warranty-period",
            name: "warrantyPeriod",
            type: "text",
            placeholder: "e.g. 2 years"
        },

        {
            label: "Purchase Date",
            id: "purchase-date",
            name: "purchaseDate",
            type: "date"
        },

        {
            label: "Warranty Expiration Date",
            id: "expiry-date",
            name: "warrantyExpirationDate",
            type: "date"
        }

    ];


    // Create all eight fields dynamically.
    extractionFields.forEach(function (field) {

        const div = document.createElement("div");

        div.className = "field-group";

        // Create label.
        const label = document.createElement("label");

        label.textContent = field.label;

        label.htmlFor = field.id;

        // Create input.
        const input = document.createElement("input");

        input.type = field.type;

        input.id = field.id;

        input.name = field.name;

        // Set optional placeholder.
        if (field.placeholder) {

            input.placeholder = field.placeholder;

        }

        // Set minimum value if provided.
        if (field.min) {

            input.min = field.min;

        }

        // Set step value if provided.
        if (field.step) {

            input.step = field.step;

        }

        // Add label and input to the container.
        div.appendChild(label);

        div.appendChild(input);

        extractionContainer.appendChild(div);

    });


    // ====================================================
    // 3. CLEAR CURRENT OPERATION
    // ====================================================

    function clearCurrentOperation() {

        // Clear both forms.
        uploadForm.reset();

        productForm.reset();

        // Remove the selected file from memory.
        selectedDocument = null;

        // Clear messages.
        uploadMessage.textContent = "";

        saveMessage.textContent = "";

        // Release the temporary preview URL.
        if (documentURL) {

            URL.revokeObjectURL(documentURL);

            documentURL = null;

        }

    }


    // ====================================================
    // 4. SUBMIT DOCUMENT FOR AI EXTRACTION
    // ====================================================

    uploadForm.addEventListener("submit", async function (event) {

        // Stop the browser's default form submission.
        event.preventDefault();

        // Get the selected file.
        const file = documentInput.files[0];

        if (!file) {

            uploadMessage.textContent =
                "Please select a document first!";

            uploadMessage.style.color = "red";

            return;

        }

        // Keep the selected file for the Save Product request.
        selectedDocument = file;

        // Clear old extracted information.
        productForm.reset();

        saveMessage.textContent = "";

        // Create FormData to send the file.
        const formData = new FormData();

        // Field name must match upload.single("document")
        // in the backend.
        formData.append("document", selectedDocument);

        uploadMessage.textContent =
            "Uploading document and extracting information...";

        uploadMessage.style.color = "blue";

        submitButton.disabled = true;

        try {

            // Send the file to the Gemini extraction route.
            const response = await fetch("/documents/extract", {

                method: "POST",

                body: formData

            });

            // Read the server response as text first.
const responseText = await response.text();

// Display debugging information in Console.
console.log("Request URL:", response.url);

console.log("HTTP Status:", response.status);

console.log(
    "Content-Type:",
    response.headers.get("content-type")
);

console.log("Server Response:", responseText);

// Convert the response text into JSON.
let result;

try {

    result = JSON.parse(responseText);

} catch (error) {

    throw new Error(
        "Backend returned HTML instead of JSON. Check the API URL and backend routes."
    );

}

console.log("Extraction response:", result);

            // Check for errors.
            if (!response.ok) {

                throw new Error(
                    result.message || "Information extraction failed."
                );

            }

            // IMPORTANT:
            // Backend returns extracted data inside result.product.
            const data = result.product;

            // Fill the input fields with extracted information.
            document.getElementById("product-name").value =
                data.productName || "";

            document.getElementById("price").value =
                data.price ?? "";

            document.getElementById("model").value =
                data.brandModel || "";

            document.getElementById("seller-name").value =
                data.sellerName || "";

            document.getElementById("product-id").value =
                data.productId || "";

            document.getElementById("warranty-period").value =
                data.warrantyPeriod || "";

            document.getElementById("purchase-date").value =
                data.purchaseDate || "";

            document.getElementById("expiry-date").value =
                data.warrantyExpirationDate || "";

            uploadMessage.textContent =
                "✓ Information extracted successfully! Please review the details.";

            uploadMessage.style.color = "green";

        } catch (error) {

            console.error("AI extraction error:", error);

            uploadMessage.textContent = error.message;

            uploadMessage.style.color = "red";

            // Keep selectedDocument so the user can retry
            // or still preview the selected file.

        } finally {

            submitButton.disabled = false;

        }

    });


    // ====================================================
    // 5. VIEW CURRENTLY SELECTED DOCUMENT
    // ====================================================

    viewButton.addEventListener("click", function () {

        if (!selectedDocument) {

            alert("Please select and submit a document first!");

            return;

        }

        // Remove previous temporary URL.
        if (documentURL) {

            URL.revokeObjectURL(documentURL);

        }

        // Create a temporary URL for the selected file.
        documentURL = URL.createObjectURL(selectedDocument);

        // Open the document in another browser tab.
        window.open(documentURL, "_blank");

    });


    // ====================================================
    // 6. SAVE PRODUCT AND DOCUMENT IN MONGODB
    // ====================================================

    productForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // A document must be selected before saving.
        if (!selectedDocument) {

            saveMessage.textContent =
                "Please upload and process a document first!";

            saveMessage.style.color = "red";

            return;

        }

        // Collect information from all eight input fields.
        const productData = {

            productName:
                document.getElementById("product-name").value,

            price:
                document.getElementById("price").value,

            brandModel:
                document.getElementById("model").value,

            sellerName:
                document.getElementById("seller-name").value,

            productId:
                document.getElementById("product-id").value,

            warrantyPeriod:
                document.getElementById("warranty-period").value,

            purchaseDate:
                document.getElementById("purchase-date").value,

            warrantyExpirationDate:
                document.getElementById("expiry-date").value

        };

        // Product name is required.
        if (!productData.productName.trim()) {

            saveMessage.textContent =
                "Please enter the Product Name.";

            saveMessage.style.color = "red";

            return;

        }

        // Create FormData.
        const formData = new FormData();

        // Send the original file again for permanent storage.
        // IMPORTANT: Field name must be document.
        formData.append("document", selectedDocument);

        // Send product information as a JSON string.
        formData.append(
            "productData",
            JSON.stringify(productData)
        );

        saveMessage.textContent = "Saving product and document...";

        saveMessage.style.color = "blue";

        saveButton.disabled = true;

        try {

            // Send product and file to the save route.
            const response = await fetch("/documents/save", {

                method: "POST",

                body: formData

            });

            const result = await response.json();

            console.log("Save response:", result);

            // Check whether saving was successful.
            if (!response.ok) {

                throw new Error(
                    result.message || "Unable to save product."
                );

            }

            // Show success message.
            saveMessage.textContent =
                "✓ Product and document saved successfully!";

            saveMessage.style.color = "green";

            // Display the newly saved document.
            displayDocument(result.document);

            // Clear the current operation.
            clearCurrentOperation();

        } catch (error) {

            console.error("Save error:", error);

            saveMessage.textContent = error.message;

            saveMessage.style.color = "red";

        } finally {

            saveButton.disabled = false;

        }

    });


    // ====================================================
    // 7. DISPLAY SAVED DOCUMENT
    // ====================================================

    function displayDocument(documentData) {

        const documentCard = document.createElement("div");

        documentCard.className = "document-card";

        // Display document name.
        const documentName = document.createElement("p");

        documentName.textContent = documentData.originalName;

        // Create link to open saved document.
        const viewLink = document.createElement("a");

        viewLink.href =
            "/documents/file/" + documentData._id;

        viewLink.target = "_blank";

        viewLink.rel = "noopener noreferrer";

        viewLink.textContent = "View Document";

        // Add elements to the document card.
        documentCard.appendChild(documentName);

        documentCard.appendChild(viewLink);

        // Add the card to the webpage.
        documentList.appendChild(documentCard);

    }


    // ====================================================
    // 8. LOAD PREVIOUSLY SAVED DOCUMENTS
    // ====================================================

    async function loadSavedDocuments() {

        try {

            // Request saved documents from MongoDB.
            const response = await fetch("/documents/saved");

const responseText = await response.text();

console.log("Saved Documents URL:", response.url);
console.log("Saved Documents Status:", response.status);
console.log(
    "Saved Documents Content-Type:",
    response.headers.get("content-type")
);
console.log("Saved Documents Response:", responseText);

let result;

try {
    result = JSON.parse(responseText);
} catch (error) {
    throw new Error("Saved documents API returned HTML instead of JSON.");
}

            if (!response.ok) {

                throw new Error(
                    result.message || "Unable to load documents."
                );

            }

            // Remove previous document cards.
            documentList.innerHTML = "";

            // Display each saved document.
            result.documents.forEach(function (documentData) {

                displayDocument(documentData);

            });

        } catch (error) {

            console.error("Loading documents error:", error);

            documentList.textContent =
                "Unable to load saved documents.";

        }

    }


    // ====================================================
    // 9. CANCEL CURRENT OPERATION
    // ====================================================

    cancelButton.addEventListener("click", function () {

        clearCurrentOperation();

    });


    // ====================================================
    // 10. LOAD DOCUMENTS WHEN PAGE OPENS
    // ====================================================

    loadSavedDocuments();


    // ====================================================
    // 11. SOCIAL MEDIA ICONS
    // ====================================================

    const socialLinks = [

        {
            href: "https://www.facebook.com",
            image: "facebook.png",
            alt: "Facebook"
        },

        {
            href: "https://www.twitter.com",
            image: "twitter.png",
            alt: "Twitter"
        },

        {
            href: "https://www.instagram.com",
            image: "instagram.png",
            alt: "Instagram"
        },

        {
            href: "https://www.youtube.com",
            image: "youtube.png",
            alt: "YouTube"
        }

    ];

    const socialContainer =
        document.getElementById("socialIcons");

    // Add icons only if the container exists.
    if (socialContainer) {

        socialLinks.forEach(function (social) {

            const a = document.createElement("a");

            a.href = social.href;

            a.target = "_blank";

            a.rel = "noopener noreferrer";

            const img = document.createElement("img");

            img.src = "../../assets/images/" + social.image;

            img.alt = social.alt;

            a.appendChild(img);

            socialContainer.appendChild(a);

        });

    }

});
