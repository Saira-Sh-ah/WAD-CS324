
//=============================================================
//========================= SUMMARY CARDS ====================
//=============================================================

document.addEventListener("DOMContentLoaded", function () {

    let summaryCards = [
        {
            title: "Total Products",
            value: 24
        },
        {
            title: "Active Warranties",
            value: 13
        },
        {
            title: "Expiring Soon",
            value: 2
        },
        {
            title: "Expired Warranties",
            value: 4
        }
            ];

    let summaryContainer = document.getElementById("summary-card");

    if (summaryContainer) {

        // Remove previously generated cards manually
        while (summaryContainer.firstChild) {
            summaryContainer.removeChild(summaryContainer.firstChild);
        }

            summaryCards.forEach(function (card) {

            // Create article
            let article = document.createElement("article");
            article.className = "summary-card";

            // Create heading
            let heading = document.createElement("h3");
            heading.textContent = card.title;

            // Create paragraph
            let paragraph = document.createElement("p");
            paragraph.textContent = card.value;

            // Add heading and paragraph to article
            article.appendChild(heading);
            article.appendChild(paragraph);

            // Add article to main container
            summaryContainer.appendChild(article);

        });

    }

});


//=============================================================
//=================== RECENTLY UPLOADED DOCUMENTS =============
//=============================================================

document.addEventListener("DOMContentLoaded", function () {

    // Document search and filter elements
    let documentSearch = document.getElementById("documentSearch");
    let documentType = document.getElementById("documentType");
    let documentSort = document.getElementById("documentSort");

    let documentContainer = document.getElementById("recent-documents");
    let selectedSummary = document.getElementById("selected-summary");


    // Sample documents
    let recentDocuments = [
        { name: "Laptop", type: "Receipt", selected: false },
        { name: "Headphones", type: "Invoice", selected: false },
        { name: "Smart Watch", type: "Warranty Card", selected: false }
    ];


    // Count selected documents
    function updateSummary() {

        let selectedCount = recentDocuments.reduce(function (count, doc) {

            if (doc.selected === true) {
                return count + 1;
            }

            return count;

        }, 0);

        if (selectedSummary) {
            selectedSummary.textContent =
                selectedCount + " documents selected";
        }

    }


    // Display documents in table
    function displayDocuments(documentsList) {

        // Remove old table rows manually
        while (documentContainer.firstChild) {
            documentContainer.removeChild(documentContainer.firstChild);
        }

        // Check if no documents are available
        if (documentsList.length === 0) {

            let row = document.createElement("tr");

            let cell = document.createElement("td");
            cell.textContent = "No documents found!";
            cell.colSpan = 3;

            row.appendChild(cell);
            documentContainer.appendChild(row);

            return;
        }


        // Display each document
        documentsList.forEach(function (doc) {

            // Create table row
            let row = document.createElement("tr");

            // Create document name cell
            let nameCell = document.createElement("td");
            nameCell.textContent = doc.name;

            // Create document type cell
            let typeCell = document.createElement("td");
            typeCell.textContent = doc.type;

            // Create action cell
            let actionCell = document.createElement("td");


            // Create View link
            let viewLink = document.createElement("a");

            viewLink.textContent = "View";
            viewLink.href = "My products.html";


            // Create Select/Deselect button
            let selectButton = document.createElement("button");

            selectButton.className = "select-document";
            selectButton.dataset.name = doc.name;

            if (doc.selected === true) {
                selectButton.textContent = "Deselect";
            }
            else {
                selectButton.textContent = "Select";
            }


            // Add View link and button to action cell
            actionCell.appendChild(viewLink);
            actionCell.appendChild(selectButton);


            // Add all cells to table row
            row.appendChild(nameCell);
            row.appendChild(typeCell);
            row.appendChild(actionCell);


            // Add row to table
            documentContainer.appendChild(row);

        });

    }


    // Search, filter, sort and display documents
    function updateDocuments() {

        let searchValue = documentSearch.value.toLowerCase();
        let selectedType = documentType.value;


        // FILTERING: Search by document name or type
        let filteredDocuments = recentDocuments.filter(function (doc) {

            return doc.name.toLowerCase().includes(searchValue) ||
                doc.type.toLowerCase().includes(searchValue);

        });


        // FILTERING: Filter by selected document type
        filteredDocuments = filteredDocuments.filter(function (doc) {

            return selectedType === "All" || doc.type === selectedType;

        });


        // SORTING: Make a copy before sorting
        let sortedDocuments = [...filteredDocuments];


        if (documentSort.value === "name-asc") {

            sortedDocuments.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

        }

        else if (documentSort.value === "name-desc") {

            sortedDocuments.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        }

        else if (documentSort.value === "type-asc") {

            sortedDocuments.sort(function (a, b) {
                return a.type.localeCompare(b.type);
            });

        }


        // DISPLAY: Show final documents
        displayDocuments(sortedDocuments);

    }


    // Initial display
    if (documentContainer && documentSearch && documentType && documentSort) {

        updateDocuments();
        updateSummary();


        // Event listeners
        documentSearch.addEventListener("input", updateDocuments);
        documentType.addEventListener("change", updateDocuments);
        documentSort.addEventListener("change", updateDocuments);


        // Select and deselect documents
        documentContainer.addEventListener("click", function (event) {

            if (event.target.classList.contains("select-document")) {

                let documentName = event.target.dataset.name;

                let clickedDocument = recentDocuments.find(function (doc) {
                    return doc.name === documentName;
                });

                if (clickedDocument) {

                    clickedDocument.selected = !clickedDocument.selected;

                    updateDocuments();
                    updateSummary();

                }

            }

        });

    }

});


//=============================================================
//====================== UPCOMING WARRANTIES =================
//=============================================================

document.addEventListener("DOMContentLoaded", function () {

    // Warranty search and filter elements
    let warrantySearch = document.getElementById("warrantySearch");
    let warrantyStatus = document.getElementById("warrantyStatus");
    let warrantySort = document.getElementById("warrantySort");

    let warrantyContainer = document.getElementById("upcoming-warranties");


    // Sample warranty records
    let upcomingWarranties = [

        {
            product: "Laptop",
            purchaseDate: "15-Oct 2025",
            expiryDate: "13-Sep 2026",
            status: "Expiring Soon"
        },

        {
            product: "Headphones",
            purchaseDate: "15-Oct 2025",
            expiryDate: "13-Sep 2026",
            status: "Active"
        },

        {
            product: "Smart Watch",
            purchaseDate: "18-Oct 2025",
            expiryDate: "14-Sep 2026",
            status: "Expired"
        }

    ];


    // Convert date into timestamp for sorting
    function convertDate(date) {

        let parts = date.split(/[- ]/);

        let day = parseInt(parts[0]);
        let monthName = parts[1];
        let year = parseInt(parts[2]);

        let months = {
            Jan: 0,
            Feb: 1,
            Mar: 2,
            Apr: 3,
            May: 4,
            Jun: 5,
            Jul: 6,
            Aug: 7,
            Sep: 8,
            Oct: 9,
            Nov: 10,
            Dec: 11
        };

        return new Date(year, months[monthName], day).getTime();

    }


    // Display warranties in table
    function displayWarranties(warrantyList) {

        // Remove old rows manually
        while (warrantyContainer.firstChild) {
            warrantyContainer.removeChild(warrantyContainer.firstChild);
        }


        // Check if no warranties are available
        if (warrantyList.length === 0) {

            let row = document.createElement("tr");

            let cell = document.createElement("td");
            cell.textContent = "No warranties found!";
            cell.colSpan = 4;

            row.appendChild(cell);
            warrantyContainer.appendChild(row);

            return;
        }


        // Display each warranty
        warrantyList.forEach(function (warranty) {

            // Create table row
            let row = document.createElement("tr");

            // Create product cell
            let productCell = document.createElement("td");
            productCell.textContent = warranty.product;

            // Create purchase date cell
            let purchaseCell = document.createElement("td");
            purchaseCell.textContent = warranty.purchaseDate;

            // Create expiry date cell
            let expiryCell = document.createElement("td");
            expiryCell.textContent = warranty.expiryDate;

            // Create status cell
            let statusCell = document.createElement("td");
            statusCell.textContent = warranty.status;


            // Add all cells to table row
            row.appendChild(productCell);
            row.appendChild(purchaseCell);
            row.appendChild(expiryCell);
            row.appendChild(statusCell);


            // Add row to table
            warrantyContainer.appendChild(row);

        });

    }


    // Search, filter, sort and display warranties
    function updateWarranties() {

        let searchValue = warrantySearch.value.toLowerCase();
        let selectedStatus = warrantyStatus.value;


        // FILTERING: Search by product name
        let filteredWarranties = upcomingWarranties.filter(function (warranty) {

            return warranty.product.toLowerCase().includes(searchValue);

        });


        // FILTERING: Filter by warranty status
        filteredWarranties = filteredWarranties.filter(function (warranty) {

            return selectedStatus === "All" ||
                warranty.status === selectedStatus;

        });


        // SORTING: Make a copy before sorting
        let sortedWarranties = [...filteredWarranties];


        if (warrantySort.value === "name-asc") {

            sortedWarranties.sort(function (a, b) {
                return a.product.localeCompare(b.product);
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


        // DISPLAY: Show final warranties
        displayWarranties(sortedWarranties);

    }


    // Initial display and event listeners
    if (warrantyContainer && warrantySearch && warrantyStatus && warrantySort) {

        updateWarranties();

        warrantySearch.addEventListener("input", updateWarranties);
        warrantyStatus.addEventListener("change", updateWarranties);
        warrantySort.addEventListener("change", updateWarranties);

    }

});


//=============================================================
//========================= SOCIAL MEDIA ICONS ===============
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

            // Create anchor
            let a = document.createElement("a");
            a.href = social.href;
            a.target = "_blank";
            a.rel = "noopener noreferrer";

            // Create image
            let img = document.createElement("img");
            img.src = "../../assets/images/" + social.image;
            img.alt = social.alt;

            // Add image inside anchor
            a.appendChild(img);

            // Add anchor inside main container
            container.appendChild(a);

        });

    }

});
