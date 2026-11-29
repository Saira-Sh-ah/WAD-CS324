//Products data
const products=[
    //1 product
    {id: "654",
    name: "Dell laptop",
    category: "Laptops",
    purchaseDate: "15 March 2026",
    expiryDate: "15 March 2028",
    status: "Active"},
    //2 product
    {id: "135",
    name: "Samsung Phone",
    category: "Mobile phones",
    purchaseDate: "10 Jan 2026",
    expiryDate: "10 Jan 2027",
    status: "Active"},
    //3 product
    {id: "888",
    name: "Sony headhpones",
    category: "Headphone",
    purchaseDate: "5 Feb 2025",
    expiryDate: "5 Feb 2026",
    status: "Expired"},
    //4 product
    {id: "633",
    name: "Hp printer",
    category: "Printers",
    purchaseDate: "20 March 2026",
    expiryDate: "20 March 2027",
    status: "Active"},
];
document.addEventListener("DOMContentLoaded", function(){
        const myProductsBody=document.getElementById("My-products-body");
        if(myProductsBody){
            products.forEach(function(product){
                const row=document.createElement("tr");
                //checkbox
                const checkboxCell=document.createElement("td");
                const checkbox=document.createElement("input");
                checkbox.type="checkbox";
                checkboxCell.appendChild(checkbox);
                row.appendChild(checkboxCell);

                //product name & id
                const productCell=document.createElement("td");
                const name=document.createElement("strong");
                name.textContent=product.name;
                const id=document.createElement("small");
                id.textContent="ID: "+product.id;
                productCell.appendChild(name);
                productCell.appendChild(document.createElement("br"));
                productCell.appendChild(id);
                row.appendChild(productCell);

                //category and dates
                const category=document.createElement("td");
                category.textContent=product.category;
                row.appendChild(category);
                const purchaseDate= document.createElement("td");
                purchaseDate.textContent=product.purchaseDate;
                row.appendChild(purchaseDate);

                const expiryDate=document.createElement("td");
                expiryDate.textContent=product.expiryDate;
                row.appendChild(expiryDate);

                //status
                const statusCell=document.createElement("td");
                const status=document.createElement("span");
                status.textContent=product.status;
                if(product.status==="Active"){
                    status.className="status active-status";}
                else{
                     status.className="status expired-status";
                }
                statusCell.appendChild(status);
                row.appendChild(statusCell);

                //actions
                const actions=document.createElement("td");
                actions.className="actions";
                const view=document.createElement("a");
                view.href="My products.html";
                view.textContent="View";

                const edit=document.createElement("a");
                edit.href="My products.html";
                edit.textContent="Edit";

                actions.appendChild(view);
                actions.appendChild(edit);
                row.appendChild(actions);
                myProductsBody.appendChild(row);
            });
        }

        //Search & Filter page
        const searchResultsBody=document.getElementById("Search-results-body");
        if(searchResultsBody){
            const searchInput=document.getElementById("product-search");
            const categoryFilter=document.getElementById("category");
            const statusFilter=document.getElementById("warranty-status");
            const purchaseDateFilter=document.getElementById("purchase-date");
            const expiryDateFilter=document.getElementById("expiry-date");
            const sortSelect=document.getElementById("Sort-products");
            const resultCount=document.getElementById("Search-result-count");
            const filterForm=document.querySelector(".filter-form");

            //products selected
            let selectedProducts=[];

            //selected products summary
            const selectedCount=document.createElement("p");
            selectedCount.textContent="Selected products: 0";
            const resultsSection=document.querySelector(".results-section");
            resultsSection.insertBefore(selectedCount, document.querySelector(".table-wrapper"));

            //display products
            function displayProducts(){
                // getting filter values
                const searchText=searchInput.value.toLowerCase();
                const selectedCategory=categoryFilter.value;
                const selectedStatus=statusFilter.value;
                const purchaseDate=purchaseDateFilter.value;
                const expiryDate=expiryDateFilter.value;

                //filtering products
                let filteredProducts=products.filter(product =>{
                    return product.name.toLowerCase().includes(searchText) &&
                    (selectedCategory === "" || product.category === selectedCategory) &&
                    (selectedStatus === "" || product.status.toLowerCase()===selectedStatus) &&
                    (purchaseDate === "" || 
                    new Date(product.purchaseDate).getDate() === Number(purchaseDate.split("-")[2]) &&
                    new Date(product.purchaseDate).getMonth() === Number(purchaseDate.split("-")[1]) - 1 &&
                    new Date(product.purchaseDate).getFullYear() === Number(purchaseDate.split("-")[0])) &&
                    (expiryDate === "" || 
                    new Date(product.expiryDate).getDate() === Number(expiryDate.split("-")[2]) &&
                    new Date(product.expiryDate).getMonth() === Number(expiryDate.split("-")[1]) - 1 &&
                    new Date(product.expiryDate).getFullYear() === Number(expiryDate.split("-")[0]));
                });

                //sorting products
                if(sortSelect.value==="name"){
                     filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                }
                else if(sortSelect.value === "expiry-early") {
                    filteredProducts.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
                }
                else if (sortSelect.value === "expiry-late") {
                    filteredProducts.sort((a, b) => new Date(b.expiryDate) - new Date(a.expiryDate));
                }
                
                //clearing old rows
                searchResultsBody.innerHTML="";

                //no product match msg
                if(filteredProducts.length===0){
                    const row=document.createElement("tr");
                    const cell=document.createElement("td");
                    cell.colSpan=7;
                    cell.textContent="No products found.";
                    row.appendChild(cell);
                    searchResultsBody.appendChild(row);
                }
                //filtered products display
                filteredProducts.forEach(product =>{
                    const row=document.createElement("tr");
                    //checkbox
                    const checkboxCell=document.createElement("td");
                    const checkbox = document.createElement("input");
                    checkbox.type = "checkbox";
                    checkbox.dataset.productId = product.id;

                    //previously selected products checked
                    if(selectedProducts.find(item => item.id=== product.id)){
                        checkbox.checked=true;
                    }
                    checkboxCell.appendChild(checkbox);
                    row.appendChild(checkboxCell);
                    //product name
                    const productCell=document.createElement("td");
                    productCell.textContent = product.name + " (ID: " + product.id + ")";
                    row.appendChild(productCell);
                    // Category
                    const categoryCell = document.createElement("td");
                    categoryCell.textContent = product.category;
                    row.appendChild(categoryCell);
                    // Purchase date
                    const purchaseCell = document.createElement("td");
                    purchaseCell.textContent = product.purchaseDate;
                    row.appendChild(purchaseCell);
                    //Expiry Date
                    const expiryCell=document.createElement("td");
                    expiryCell.textContent= product.expiryDate;
                    row.appendChild(expiryCell);
                    //status
                    const statusCell=document.createElement("td");
                    statusCell.textContent= product.status;
                    row.appendChild(statusCell);
                    //action
                    const actionCell=document.createElement("td");
                    const viewLink=document.createElement("a");
                    viewLink.href="My products.html";
                    viewLink.textContent="View";
                    actionCell.appendChild(viewLink);
                    row.appendChild(actionCell);
                    searchResultsBody.appendChild(row);
                });

                //update results count
                resultCount.textContent=filteredProducts.length+" products found. ";
            }
            //search and filter events
            filterForm.addEventListener("input", displayProducts);
            filterForm.addEventListener("change", displayProducts);
            //preventing form from reloading the page
            filterForm.addEventListener("submit", function(event){
                event.preventDefault();
                displayProducts();
            });
            //clear filters
            filterForm.addEventListener("reset", function(){
                setTimeout(displayProducts, 0);
            });
            //sorting event
            sortSelect.addEventListener("change", displayProducts);
            //event delegation for product selection
            searchResultsBody.addEventListener("change", function(event){
                if(event.target.dataset.productId){
                    const productId=event.target.dataset.productId;
                    //finding selected product
                    const selectedProduct=products.find(product=> product.id===productId);
                    if(event.target.checked){
                        if(selectedProduct){
                            selectedProducts.push(selectedProduct);
                        }
                    }
                    else{
                        selectedProducts=selectedProducts.filter(product=>product.id!==productId);
                    }
                    //selected product count
                    const totalSelected=selectedProducts.reduce((total, product)=>{
                        return total+1;
                    },0);
                    selectedCount.textContent="Selected products: "+ totalSelected;
                }
            });
            displayProducts();
        }

});