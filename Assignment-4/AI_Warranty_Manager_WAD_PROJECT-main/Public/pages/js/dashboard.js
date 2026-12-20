
//=============================================================
//                  DASHBOARD - DATABASE CONNECTION
//=============================================================

document.addEventListener("DOMContentLoaded", function () {

    // Store database records received from the server.
    let summaryData = {};
    let recentDocuments = [];
    let upcomingWarranties = [];

    // Get dashboard HTML elements.
    let summaryContainer = document.getElementById("summary-card");

    let documentSearch = document.getElementById("documentSearch");
    let documentType = document.getElementById("documentType");
    let documentSort = document.getElementById("documentSort");
    let documentContainer = document.getElementById("recent-documents");
    let selectedSummary = document.getElementById("selected-summary");

    let warrantySearch = document.getElementById("warrantySearch");
    let warrantyStatus = document.getElementById("warrantyStatus");
    let warrantySort = document.getElementById("warrantySort");
    let warrantyContainer = document.getElementById("upcoming-warranties");


    //=========================================================
    //                  SUMMARY CARDS
    //=========================================================

    function updateSummaryCards() {

        if (!summaryContainer) return;

        // Clear previously displayed cards.
        summaryContainer.innerHTML = "";

        // Values come from the MongoDB database through the API.
        let summaryCards = [
            {
                title: "Total Products",
                value: summaryData.totalProducts || 0
            },
            {
                title: "Active Warranties",
                value: summaryData.activeWarranties || 0
            },
            {
                title: "Expiring Soon",
                value: summaryData.expiringSoon || 0
            },
            {
                title: "Expired Warranties",
                value: summaryData.expiredWarranties || 0
            }
        ];

        summaryCards.forEach(function (card) {

            let article = document.createElement("article");
            article.className = "summary-card";

            let heading = document.createElement("h3");
            heading.textContent = card.title;

            let paragraph = document.createElement("p");
            paragraph.textContent = card.value;

            article.appendChild(heading);
            article.appendChild(paragraph);

            summaryContainer.appendChild(article);

        });

    }


    //=========================================================
    //             RECENTLY UPLOADED DOCUMENTS
    //=========================================================

    // Convert the stored file type into a readable category.
    function getDocumentType(fileType) {

        let type = String(fileType || "").toLowerCase();

        if (type.includes("pdf")) {
            return "PDF";
        }

        if (
            type.includes("word") ||
            type.includes("document") ||
            type.includes("msword") ||
            type.includes("officedocument")
        ) {
            return "Word";
        }

        if (
            type.includes("image") ||
            type.includes("png") ||
            type.includes("jpeg") ||
            type.includes("jpg")
        ) {
            return "Image";
        }

        return fileType || "Other";
    }


    // Count the selected documents.
    function updateSelectedSummary() {

        if (!selectedSummary) return;

        let selectedCount = recentDocuments.reduce(function (count, doc) {

            if (doc.selected === true) {
                return count + 1;
            }

            return count;

        }, 0);

        selectedSummary.textContent =
            "Selected Documents: " + selectedCount;

    }


    // Display documents in the table.
    function displayDocuments(documentsList) {

        if (!documentContainer) return;

        documentContainer.innerHTML = "";

        if (documentsList.length === 0) {

            let row = document.createElement("tr");
            let cell = document.createElement("td");

            cell.textContent = "No documents found!";
            cell.colSpan = 3;

            row.appendChild(cell);
            documentContainer.appendChild(row);

            return;
        }

        documentsList.forEach(function (doc) {

            let row = document.createElement("tr");

            // Document name.
            let nameCell = document.createElement("td");
            nameCell.textContent = doc.originalName || "Unnamed Document";

            // Document type.
            let typeCell = document.createElement("td");
            typeCell.textContent = getDocumentType(doc.fileType);

            // Action buttons.
            let actionCell = document.createElement("td");

            let viewLink = document.createElement("a");
            viewLink.textContent = "View";

            // Open the products page to view the related document.
            viewLink.href = "My products.html";

            let selectButton = document.createElement("button");
            selectButton.className = "select-document";
            selectButton.dataset.id = doc._id;

            selectButton.textContent =
                doc.selected ? "Deselect" : "Select";

            actionCell.appendChild(viewLink);
            actionCell.appendChild(selectButton);

            row.appendChild(nameCell);
            row.appendChild(typeCell);
            row.appendChild(actionCell);

            documentContainer.appendChild(row);

        });

    }


    // Search, filter and sort documents.
    function updateDocuments() {

        if (!documentSearch || !documentType || !documentSort) return;

        let searchValue = documentSearch.value.toLowerCase();
        let selectedType = documentType.value;

        // Search document names.
        let filteredDocuments = recentDocuments.filter(function (doc) {

            let documentName =
                (doc.originalName || "").toLowerCase();

            let productName =
                doc.product && doc.product.productName
                    ? doc.product.productName.toLowerCase()
                    : "";

            return documentName.includes(searchValue) ||
                productName.includes(searchValue);

        });

        // Filter by document type.
        filteredDocuments = filteredDocuments.filter(function (doc) {

            let type = getDocumentType(doc.fileType);

            return selectedType === "All" ||
                type === selectedType;

        });

        // Make a copy before sorting.
        let sortedDocuments = [...filteredDocuments];

        if (documentSort.value === "name-asc") {

            sortedDocuments.sort(function (a, b) {
                return (a.originalName || "").localeCompare(
                    b.originalName || ""
                );
            });

        }

        else if (documentSort.value === "name-desc") {

            sortedDocuments.sort(function (a, b) {
                return (b.originalName || "").localeCompare(
                    a.originalName || ""
                );
            });

        }

        else if (documentSort.value === "type-asc") {

            sortedDocuments.sort(function (a, b) {
                return getDocumentType(a.fileType).localeCompare(
                    getDocumentType(b.fileType)
                );
            });

        }

        displayDocuments(sortedDocuments);

    }


    // Select and deselect documents.
    if (documentContainer) {

        documentContainer.addEventListener("click", function (event) {

            if (event.target.classList.contains("select-document")) {

                let documentId = event.target.dataset.id;

                let clickedDocument = recentDocuments.find(function (doc) {
                    return doc._id === documentId;
                });

                if (clickedDocument) {

                    clickedDocument.selected = !clickedDocument.selected;

                    updateDocuments();
                    updateSelectedSummary();

                }

            }

        });

    }


    // Document search and filter events.
    if (documentSearch) {
        documentSearch.addEventListener("input", updateDocuments);
    }

    if (documentType) {
        documentType.addEventListener("change", updateDocuments);
    }

    if (documentSort) {
        documentSort.addEventListener("change", updateDocuments);
    }


    //=========================================================
    //                  UPCOMING WARRANTIES
    //=========================================================

    // Format database dates for display.
    function formatDate(date) {

        if (!date) return "Not Available";

        let parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not Available";
        }

        return parsedDate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Karachi"
        });

    }


    // Convert date into timestamp for sorting.
    function convertDate(date) {

        if (!date) return 0;

        let timestamp = new Date(date).getTime();

        return Number.isNaN(timestamp) ? 0 : timestamp;

    }


    // Display warranty records.
    function displayWarranties(warrantyList) {

        if (!warrantyContainer) return;

        warrantyContainer.innerHTML = "";

        if (warrantyList.length === 0) {

            let row = document.createElement("tr");
            let cell = document.createElement("td");

            cell.textContent = "No warranties found!";
            cell.colSpan = 4;

            row.appendChild(cell);
            warrantyContainer.appendChild(row);

            return;
        }

        warrantyList.forEach(function (warranty) {

            let row = document.createElement("tr");

            // Product name.
            let productCell = document.createElement("td");
            productCell.textContent = warranty.product || "Unknown Product";

            // Purchase date.
            let purchaseCell = document.createElement("td");
            purchaseCell.textContent = formatDate(warranty.purchaseDate);

            // Expiration date.
            let expiryCell = document.createElement("td");
            expiryCell.textContent = formatDate(warranty.expiryDate);

            // Warranty status.
            let statusCell = document.createElement("td");
            statusCell.textContent = warranty.status || "Unknown";

            row.appendChild(productCell);
            row.appendChild(purchaseCell);
            row.appendChild(expiryCell);
            row.appendChild(statusCell);

            warrantyContainer.appendChild(row);

        });

    }


    // Search, filter and sort warranty records.
    function updateWarranties() {

        if (
            !warrantySearch ||
            !warrantyStatus ||
            !warrantySort
        ) return;

        let searchValue = warrantySearch.value.toLowerCase();
        let selectedStatus = warrantyStatus.value;

        // Search by product name.
        let filteredWarranties = upcomingWarranties.filter(
            function (warranty) {

                return (warranty.product || "")
                    .toLowerCase()
                    .includes(searchValue);

            }
        );

        // Filter by warranty status.
        filteredWarranties = filteredWarranties.filter(
            function (warranty) {

                return selectedStatus === "All" ||
                    warranty.status === selectedStatus;

            }
        );

        // Make a copy before sorting.
        let sortedWarranties = [...filteredWarranties];

        if (warrantySort.value === "name-asc") {

            sortedWarranties.sort(function (a, b) {
                return (a.product || "").localeCompare(b.product || "");
            });

        }

        else if (warrantySort.value === "expiry-asc") {

            sortedWarranties.sort(function (a, b) {
                return convertDate(a.expiryDate) -
                    convertDate(b.expiryDate);
            });

        }

        else if (warrantySort.value === "expiry-desc") {

            sortedWarranties.sort(function (a, b) {
                return convertDate(b.expiryDate) -
                    convertDate(a.expiryDate);
            });

        }

        displayWarranties(sortedWarranties);

    }


    // Warranty search and filter events.
    if (warrantySearch) {
        warrantySearch.addEventListener("input", updateWarranties);
    }

    if (warrantyStatus) {
        warrantyStatus.addEventListener("change", updateWarranties);
    }

    if (warrantySort) {
        warrantySort.addEventListener("change", updateWarranties);
    }


    //=========================================================
    //              LOAD DASHBOARD FROM DATABASE
    //=========================================================

    async function loadDashboard() {

        try {

            // Request dashboard information from Express.
            const response = await fetch("/dashboard");

            if (!response.ok) {
                throw new Error("Unable to load dashboard information.");
            }

            const data = await response.json();

            // Get summary information.
            summaryData = data.summary || {};

            // Get uploaded documents.
            recentDocuments = (data.documents || []).map(function (doc) {

                return {
                    ...doc,
                    selected: false
                };

            });

            // Get warranty information.
            upcomingWarranties = data.warranties || [];

            // Display database information.
            updateSummaryCards();

            updateDocuments();
            updateSelectedSummary();

            updateWarranties();

        }

        catch (error) {

            console.error("Dashboard loading error:", error);

            if (summaryContainer) {
                summaryContainer.textContent =
                    "Unable to load dashboard information.";
            }

            if (documentContainer) {
                documentContainer.innerHTML =
                    "<tr><td colspan='3'>Unable to load documents.</td></tr>";
            }

            if (warrantyContainer) {
                warrantyContainer.innerHTML =
                    "<tr><td colspan='4'>Unable to load warranties.</td></tr>";
            }

        }

    }


    // Load dashboard data when the page opens.
    loadDashboard();

});


//=============================================================
//                  SOCIAL MEDIA ICONS
//=============================================================

document.addEventListener("DOMContentLoaded", function () {

    let socialLinks = [
        {
            href: "https://www.facebook.com",
            image: "facebook.png",
            alt: "Facebook-Image"
        },
        {
            href: "https://www.twitter.com",
            image: "twitter.png",
            alt: "Twitter-Image"
        },
        {
            href: "https://www.instagram.com",
            image: "instagram.png",
            alt: "Instagram-Image"
        },
        {
            href: "https://www.youtube.com",
            image: "youtube.png",
            alt: "YouTube-Image"
        }
    ];

    let container = document.getElementById("socialIcons");

    if (container) {

        socialLinks.forEach(function (social) {

            let a = document.createElement("a");

            a.href = social.href;
            a.target = "_blank";
            a.rel = "noopener noreferrer";

            let img = document.createElement("img");

            img.src = "../../assets/images/" + social.image;
            img.alt = social.alt;

            a.appendChild(img);
            container.appendChild(a);

        });

    }

});
