// By Mahnoor
// =====================================================
// MY PRODUCTS + SEARCH & FILTER (loads real data from MongoDB)
// =====================================================
// Both pages share this file. Each page only runs its own part,
// depending on which elements exist on the page.
//
// API used (routes/productRoutes.js):
//   GET    /api/products        PUT /api/products/:id        DELETE /api/products/:id
// Uploaded document file:  GET /documents/file/:documentId

const CATEGORIES = ["Laptops", "Mobile phones", "Headphone", "Printers", "Other"];

// All products from the database (filled by loadProducts)
let products = [];

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

// Fetch all products from the server.
async function loadProducts() {
    const response = await fetch("/api/products");
    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load products.");
    }
    products = data.products;
}

// "2026-03-15"  ->  "15 Mar 2026"   (no time-zone shifting)
function formatDate(isoDate) {
    if (!isoDate) {
        return "—";
    }
    const parts = isoDate.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString(
        "en-GB",
        { day: "numeric", month: "short", year: "numeric" }
    );
}

// Status text from the server -> CSS class
function statusClass(status) {
    if (status === "Active") return "status active-status";
    if (status === "Expiring Soon") return "status expiring-status";
    if (status === "Expired") return "status expired-status";
    return "status unknown-status";
}

// Status text from the server -> value used by the filter dropdown
function statusKey(status) {
    if (status === "Active") return "active";
    if (status === "Expiring Soon") return "expiring";
    if (status === "Expired") return "expired";
    return "none";
}

// Fill a <select> with the category list.
function fillCategories(select, firstOptionText) {
    select.replaceChildren();
    if (firstOptionText) {
        const first = document.createElement("option");
        first.value = "";
        first.textContent = firstOptionText;
        select.appendChild(first);
    }
    CATEGORIES.forEach(function (category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

function createStatusBadge(status) {
    const badge = document.createElement("span");
    badge.textContent = status;
    badge.className = statusClass(status);
    return badge;
}

function createCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    return cell;
}

// Product name + ID cell (textContent only, so user text can never run as HTML)
function createProductCell(product) {
    const cell = document.createElement("td");
    const name = document.createElement("strong");
    name.textContent = product.productName;
    cell.appendChild(name);

    const details = [product.brandModel, product.productId ? "ID: " + product.productId : ""]
        .filter(function (text) { return text; })
        .join(" | ");

    if (details) {
        cell.appendChild(document.createElement("br"));
        const small = document.createElement("small");
        small.textContent = details;
        cell.appendChild(small);
    }
    return cell;
}

function showMessageRow(tbody, text) {
    tbody.replaceChildren();
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 7;
    cell.textContent = text;
    row.appendChild(cell);
    tbody.appendChild(row);
}

// -----------------------------------------------------
// MAIN
// -----------------------------------------------------

document.addEventListener("DOMContentLoaded", async function () {

    const myProductsBody = document.getElementById("My-products-body");
    const searchResultsBody = document.getElementById("Search-results-body");

    // =================================================
    // MY PRODUCTS PAGE
    // =================================================
    if (myProductsBody) {

        const title = document.getElementById("products-title");
        const showing = document.getElementById("products-showing");
        const message = document.getElementById("page-message");
        const rowsSelect = document.getElementById("rows");
        const prevLink = document.getElementById("prev-page");
        const nextLink = document.getElementById("next-page");
        const currentPage = document.getElementById("current-page");
        const deleteSelectedButton = document.getElementById("delete-selected");
        const editPanel = document.getElementById("edit-panel");
        const editForm = document.getElementById("edit-form");
        const editCancel = document.getElementById("edit-cancel");

        // form.elements.name is the INPUT (form.name would be the form's own attribute)
        const fields = editForm.elements;

        let page = 1;
        let selectedIds = [];

        fillCategories(fields.category);

        function showMessage(text, type) {
            message.textContent = text;
            message.className = "page-message " + (type || "");
        }

        function updateDeleteButton() {
            deleteSelectedButton.textContent = "Delete selected (" + selectedIds.length + ")";
            deleteSelectedButton.disabled = selectedIds.length === 0;
        }

        // Draw the current page of the table
        function renderMyProducts() {

            const rowsPerPage = Number(rowsSelect.value);
            const totalPages = Math.max(1, Math.ceil(products.length / rowsPerPage));
            if (page > totalPages) page = totalPages;

            const start = (page - 1) * rowsPerPage;
            const visible = products.slice(start, start + rowsPerPage);

            title.textContent = "My Products(" + products.length + ")";
            showing.textContent = products.length === 0
                ? "No products yet. Upload a document to add one."
                : "Showing " + (start + 1) + "-" + (start + visible.length) + " of " + products.length + " products";

            currentPage.textContent = page;
            prevLink.classList.toggle("disabled", page === 1);
            nextLink.classList.toggle("disabled", page === totalPages);

            myProductsBody.replaceChildren();

            if (products.length === 0) {
                showMessageRow(myProductsBody, "No products found.");
                return;
            }

            visible.forEach(function (product) {
                const row = document.createElement("tr");

                // checkbox
                const checkboxCell = document.createElement("td");
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.dataset.productId = product._id;
                checkbox.checked = selectedIds.includes(product._id);
                checkboxCell.appendChild(checkbox);
                row.appendChild(checkboxCell);

                row.appendChild(createProductCell(product));
                row.appendChild(createCell(product.category));
                row.appendChild(createCell(formatDate(product.purchaseDate)));
                row.appendChild(createCell(formatDate(product.warrantyExpirationDate)));

                const statusCell = document.createElement("td");
                statusCell.appendChild(createStatusBadge(product.status));
                row.appendChild(statusCell);

                // actions: View (uploaded document), Edit, Delete
                const actions = document.createElement("td");
                actions.className = "actions";

                if (product.documentId) {
                    const view = document.createElement("a");
                    view.href = "/documents/file/" + product.documentId;
                    view.target = "_blank";
                    view.rel = "noopener";
                    view.textContent = "View";
                    actions.appendChild(view);
                } else {
                    const noFile = document.createElement("span");
                    noFile.className = "no-file";
                    noFile.textContent = "No file";
                    actions.appendChild(noFile);
                }

                const edit = document.createElement("button");
                edit.type = "button";
                edit.textContent = "Edit";
                edit.dataset.action = "edit";
                edit.dataset.id = product._id;
                actions.appendChild(edit);

                const remove = document.createElement("button");
                remove.type = "button";
                remove.textContent = "Delete";
                remove.className = "delete-action";
                remove.dataset.action = "delete";
                remove.dataset.id = product._id;
                actions.appendChild(remove);

                row.appendChild(actions);
                myProductsBody.appendChild(row);
            });
        }

        async function refresh() {
            try {
                await loadProducts();
                // forget selections of products that no longer exist
                selectedIds = selectedIds.filter(function (id) {
                    return products.find(function (p) { return p._id === id; });
                });
                updateDeleteButton();
                renderMyProducts();
            } catch (error) {
                showing.textContent = "";
                showMessageRow(myProductsBody, "Could not load products. Please refresh the page.");
            }
        }

        async function deleteProducts(ids) {
            const responses = await Promise.all(ids.map(function (id) {
                return fetch("/api/products/" + id, { method: "DELETE" });
            }));
            const failed = responses.filter(function (r) { return !r.ok; }).length;
            if (failed > 0) {
                showMessage(failed + " product(s) could not be deleted.", "error");
            } else {
                showMessage(ids.length === 1 ? "Product deleted." : ids.length + " products deleted.", "success");
            }
            selectedIds = selectedIds.filter(function (id) { return !ids.includes(id); });
            await refresh();
        }

        // ---- Event delegation: ONE listener for every Edit / Delete button ----
        myProductsBody.addEventListener("click", async function (event) {

            const action = event.target.dataset.action;
            const id = event.target.dataset.id;
            if (!action) return;

            if (action === "delete") {
                const product = products.find(function (p) { return p._id === id; });
                if (!product) return;
                if (confirm('Delete "' + product.productName + '" and its uploaded document?')) {
                    await deleteProducts([id]);
                }
            }

            if (action === "edit") {
                const product = products.find(function (p) { return p._id === id; });
                if (!product) return;

                fields.id.value = product._id;
                fields.productName.value = product.productName;
                fields.category.value = product.category;
                fields.brandModel.value = product.brandModel;
                fields.sellerName.value = product.sellerName;
                fields.productId.value = product.productId;
                fields.price.value = product.price === null ? "" : product.price;
                fields.warrantyPeriod.value = product.warrantyPeriod;
                fields.purchaseDate.value = product.purchaseDate || "";
                fields.warrantyExpirationDate.value = product.warrantyExpirationDate || "";

                showMessage("", "");
                editPanel.hidden = false;
                editPanel.scrollIntoView({ behavior: "smooth" });
            }
        });

        // ---- checkbox selection (event delegation) ----
        myProductsBody.addEventListener("change", function (event) {
            const id = event.target.dataset.productId;
            if (!id) return;

            if (event.target.checked) {
                if (!selectedIds.includes(id)) selectedIds.push(id);
            } else {
                selectedIds = selectedIds.filter(function (selected) { return selected !== id; });
            }
            updateDeleteButton();
        });

        deleteSelectedButton.addEventListener("click", async function () {
            if (selectedIds.length === 0) return;
            if (confirm("Delete " + selectedIds.length + " selected product(s) and their documents?")) {
                await deleteProducts(selectedIds.slice());
            }
        });

        // ---- edit form ----
        editCancel.addEventListener("click", function () {
            editPanel.hidden = true;
        });

        editForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const data = Object.fromEntries(new FormData(editForm));
            const id = data.id;
            delete data.id;

            // client-side validation (the server checks again)
            if (!data.productName.trim()) {
                showMessage("Product name is required.", "error");
                return;
            }
            if (data.price !== "" && Number(data.price) < 0) {
                showMessage("Price cannot be negative.", "error");
                return;
            }
            if (data.purchaseDate && data.warrantyExpirationDate && data.warrantyExpirationDate < data.purchaseDate) {
                showMessage("Warranty expiry cannot be before the purchase date.", "error");
                return;
            }

            try {
                const response = await fetch("/api/products/" + id, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    showMessage(result.message || "Could not save changes.", "error");
                    return;
                }

                editPanel.hidden = true;
                showMessage("Product updated.", "success");
                await refresh();
            } catch (error) {
                showMessage("Network error. Please try again.", "error");
            }
        });

        // ---- pagination ----
        rowsSelect.addEventListener("change", function () { page = 1; renderMyProducts(); });
        prevLink.addEventListener("click", function (event) {
            event.preventDefault();
            if (page > 1) { page--; renderMyProducts(); }
        });
        nextLink.addEventListener("click", function (event) {
            event.preventDefault();
            const totalPages = Math.ceil(products.length / Number(rowsSelect.value));
            if (page < totalPages) { page++; renderMyProducts(); }
        });

        updateDeleteButton();
        await refresh();
    }

    // =================================================
    // SEARCH & FILTER PAGE
    // =================================================
    if (searchResultsBody) {

        const searchInput = document.getElementById("product-search");
        const categoryFilter = document.getElementById("category");
        const statusFilter = document.getElementById("warranty-status");
        const purchaseDateFilter = document.getElementById("purchase-date");
        const expiryDateFilter = document.getElementById("expiry-date");
        const sortSelect = document.getElementById("Sort-products");
        const resultCount = document.getElementById("Search-result-count");
        const filterForm = document.querySelector(".filter-form");
        const filterTags = document.getElementById("filter-tags");

        fillCategories(categoryFilter, "All Categories");

        // products selected with the checkboxes
        let selectedProducts = [];

        // selected products summary
        const selectedCount = document.createElement("p");
        selectedCount.textContent = "Selected products: 0";
        const resultsSection = document.querySelector(".results-section");
        resultsSection.insertBefore(selectedCount, document.querySelector(".table-wrapper"));

        // "Applied Filters" tags
        function showAppliedFilters() {
            const labels = [];
            if (searchInput.value.trim()) labels.push("Search: " + searchInput.value.trim());
            if (categoryFilter.value) labels.push("Category: " + categoryFilter.value);
            if (statusFilter.value) labels.push("Status: " + statusFilter.options[statusFilter.selectedIndex].text);
            if (purchaseDateFilter.value) labels.push("Purchased: " + formatDate(purchaseDateFilter.value));
            if (expiryDateFilter.value) labels.push("Expires: " + formatDate(expiryDateFilter.value));

            filterTags.replaceChildren();
            if (labels.length === 0) labels.push("No filters selected");

            labels.forEach(function (label) {
                const tag = document.createElement("span");
                tag.className = "filter-tag";
                tag.textContent = label;
                filterTags.appendChild(tag);
            });
        }

        // filter + sort + display
        function displayProducts() {

            const searchText = searchInput.value.trim().toLowerCase();
            const selectedCategory = categoryFilter.value;
            const selectedStatus = statusFilter.value;
            const purchaseDate = purchaseDateFilter.value;
            const expiryDate = expiryDateFilter.value;

            // filtering products
            let filteredProducts = products.filter(function (product) {
                return (
                    (product.productName.toLowerCase().includes(searchText) ||
                        product.brandModel.toLowerCase().includes(searchText)) &&
                    (selectedCategory === "" || product.category === selectedCategory) &&
                    (selectedStatus === "" || statusKey(product.status) === selectedStatus) &&
                    (purchaseDate === "" || product.purchaseDate === purchaseDate) &&
                    (expiryDate === "" || product.warrantyExpirationDate === expiryDate)
                );
            });

            // sorting products (products without an expiry date go last)
            if (sortSelect.value === "name") {
                filteredProducts.sort(function (a, b) {
                    return a.productName.localeCompare(b.productName);
                });
            } else {
                const direction = sortSelect.value === "expiry-early" ? 1 : -1;
                filteredProducts.sort(function (a, b) {
                    if (!a.warrantyExpirationDate && !b.warrantyExpirationDate) return 0;
                    if (!a.warrantyExpirationDate) return 1;
                    if (!b.warrantyExpirationDate) return -1;
                    return direction * a.warrantyExpirationDate.localeCompare(b.warrantyExpirationDate);
                });
            }

            searchResultsBody.replaceChildren();

            if (filteredProducts.length === 0) {
                showMessageRow(searchResultsBody, "No products found.");
            }

            filteredProducts.forEach(function (product) {
                const row = document.createElement("tr");

                // checkbox
                const checkboxCell = document.createElement("td");
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.dataset.productId = product._id;
                if (selectedProducts.find(function (item) { return item._id === product._id; })) {
                    checkbox.checked = true;   // keep earlier selections ticked
                }
                checkboxCell.appendChild(checkbox);
                row.appendChild(checkboxCell);

                row.appendChild(createProductCell(product));
                row.appendChild(createCell(product.category));
                row.appendChild(createCell(formatDate(product.purchaseDate)));
                row.appendChild(createCell(formatDate(product.warrantyExpirationDate)));

                const statusCell = document.createElement("td");
                statusCell.appendChild(createStatusBadge(product.status));
                row.appendChild(statusCell);

                // action: open the uploaded document
                const actionCell = document.createElement("td");
                actionCell.className = "actions";
                if (product.documentId) {
                    const viewLink = document.createElement("a");
                    viewLink.href = "/documents/file/" + product.documentId;
                    viewLink.target = "_blank";
                    viewLink.rel = "noopener";
                    viewLink.textContent = "View";
                    actionCell.appendChild(viewLink);
                } else {
                    const noFile = document.createElement("span");
                    noFile.className = "no-file";
                    noFile.textContent = "No file";
                    actionCell.appendChild(noFile);
                }
                row.appendChild(actionCell);

                searchResultsBody.appendChild(row);
            });

            // update results count + applied filter tags
            resultCount.textContent = filteredProducts.length + " products found. ";
            showAppliedFilters();
        }

        // search and filter events
        filterForm.addEventListener("input", displayProducts);
        filterForm.addEventListener("change", displayProducts);
        // preventing form from reloading the page
        filterForm.addEventListener("submit", function (event) {
            event.preventDefault();
            displayProducts();
        });
        // clear filters
        filterForm.addEventListener("reset", function () {
            setTimeout(displayProducts, 0);
        });
        // sorting event
        sortSelect.addEventListener("change", displayProducts);

        // event delegation for product selection
        searchResultsBody.addEventListener("change", function (event) {
            if (event.target.dataset.productId) {
                const productId = event.target.dataset.productId;
                const selectedProduct = products.find(function (product) {
                    return product._id === productId;
                });

                if (event.target.checked) {
                    if (selectedProduct) selectedProducts.push(selectedProduct);
                } else {
                    selectedProducts = selectedProducts.filter(function (product) {
                        return product._id !== productId;
                    });
                }

                // selected product count
                const totalSelected = selectedProducts.reduce(function (total) {
                    return total + 1;
                }, 0);
                selectedCount.textContent = "Selected products: " + totalSelected;
            }
        });

        // first load from the database
        try {
            await loadProducts();
            displayProducts();
        } catch (error) {
            resultCount.textContent = "";
            showMessageRow(searchResultsBody, "Could not load products. Please refresh the page.");
        }
    }
});
