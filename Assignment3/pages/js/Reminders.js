document.addEventListener("DOMContentLoaded", function () {

    //=============================================================
    //Reminder data

    let reminders = [
        {
            id: 1,
            product: "Laptop",
            expiryDate: "21/10/2026",
            selected: false
        },
        {
            id: 2,
            product: "Headphones",
            expiryDate: "15/12/2026",
            selected: false
        },
        {
            id: 3,
            product: "Smart Watch",
            expiryDate: "10/01/2027",
            selected: false
        }
    ];
    // Getting HTML elements
    let reminderContainer = document.getElementById("reminder-container");
    let sortReminders = document.getElementById("sortReminders");
    let selectedSummary = document.getElementById("selectedSummary");

    reminderContainer.addEventListener("click", function (event) {
        // Find the button that was clicked
        let button = event.target.closest("button");
        // Check whether it is a Select Reminder button
        if (button && button.dataset.action === "select") {
            // Get reminder ID
            let clickedId = Number(button.dataset.id);
            // Find the reminder using find()
            let clickedReminder = reminders.find(function (reminder) {

                return reminder.id === clickedId;
            });

            // Toggle selected status
            if (clickedReminder) {

                clickedReminder.selected = !clickedReminder.selected;

            }
            console.log(clickedReminder);
            // Update counter
            updateSummary();
            // Update button text and cards
            updateReminders();

        }
    });
    //=============================================================
    // SELECTED SUMMARY  REDUCE
    //=============================================================

    function updateSummary() {

        let totalSelected = reminders.reduce(function (total, reminder) {

            if (reminder.selected === true) {

                return total + 1;

            }
            return total;

        }, 0);

        selectedSummary.textContent = "Selected Reminders: " + totalSelected;

    }


    //=============================================================
    //                     CONVERT DATE
    //=============================================================

    function convertDate(date) {

        let parts = date.split("/");

        return new Date(
            parts[2],
            parts[1] - 1,
            parts[0]
        ).getTime();
    }
    //=============================================================
    // sort reminders
    function updateReminders() {
        // Create a copy of the original reminders
        let sortedReminders = [...reminders];
        // Get selected sorting option
        let sortValue = sortReminders.value;
        //=========================================================
        //early expire
        //=========================================================

        if (sortValue === "earliest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(a.expiryDate) -
                    convertDate(b.expiryDate);

            });

        }
        //=========================================================
        //                     LATEST EXPIRY
        //=========================================================

        else if (sortValue === "latest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(b.expiryDate) -
                    convertDate(a.expiryDate);

            });

        }
        //=========================================================
        //                     ALPHABETICAL
        //=========================================================

        else if (sortValue === "alphabetical") {

            sortedReminders.sort(function (a, b) {

                return a.product.localeCompare(b.product);

            });

        }
        //=========================================================
        //  display reminderssss
        //=========================================================
        // Remove previously displayed cards manually
        while (reminderContainer.firstChild) {
            reminderContainer.removeChild(
                reminderContainer.firstChild
            );
        }
        // Check whether reminders exist
        if (sortedReminders.length === 0) {

            reminderContainer.textContent = "No reminders found.";
        }
        // Display reminder cards
        else {
            sortedReminders.forEach(function (reminder) {
                // Creating article
                let article = document.createElement("article");
                article.className = "card-for-reminder";
                // Creating heading
                let heading = document.createElement("h3");
                heading.textContent = reminder.product;
                // Creating paragraph
                let paragraph = document.createElement("p");
                paragraph.textContent =
                    "Expiration Date: " + reminder.expiryDate;
                // Creating select button
                let button = document.createElement("button");

                if (reminder.selected === true) {

                    button.textContent = "Deselect Reminder";
                }
                else {
                    button.textContent = "Select Reminder";
                }
                button.dataset.id = reminder.id;
                button.dataset.action = "select";
                // Adding elements inside article
                article.appendChild(heading);

                article.appendChild(paragraph);

                article.appendChild(button);


                // Adding article inside reminder container
                reminderContainer.appendChild(article);

            });
        }
    }
    //=============================================================
    // this is for initial display
    //=============================================================
    updateReminders();
    updateSummary();
    //=============================================================
    //  Sorting event
    //=============================================================
    sortReminders.addEventListener("change", function () {
        updateReminders();
    });
});