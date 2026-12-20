
document.addEventListener("DOMContentLoaded", function () {

    //=============================================================
    // REMINDER DATA
    //=============================================================

    // Initially, the reminders array is empty.
    // We will fill it with data received from MongoDB.
    let reminders = [];

    // Getting HTML elements
    let reminderContainer = document.getElementById("reminder-container");
    let sortReminders = document.getElementById("sortReminders");
    let selectedSummary = document.getElementById("selectedSummary");


    //=============================================================
    // FETCH REMINDERS FROM DATABASE
    //=============================================================

    function loadReminders() {

        // Display loading message while data is being fetched.
        reminderContainer.textContent = "Loading reminders...";

        // The dashboard API already returns warranty information.
        fetch("/dashboard")

            .then(function (response) {

                // Check whether the server returned a successful response.
                if (!response.ok) {
                    throw new Error("Unable to load reminders.");
                }

                return response.json();
            })

            .then(function (data) {

                // Check whether the API returned warranty information.
                if (!data.success || !Array.isArray(data.warranties)) {
                    throw new Error("Invalid reminder data received.");
                }

                // Get warranty information from the database response.
                reminders = data.warranties.map(function (warranty) {

                    return {
                        id: String(warranty.id),
                        product: warranty.product,
                        expiryDate: warranty.expiryDate,
                        status: warranty.status,
                        selected: false
                    };

                });

                // Display reminders and update the selected counter.
                updateReminders();
                updateSummary();

            })

            .catch(function (error) {

                console.error("Reminders loading error:", error);

                reminderContainer.textContent =
                    "Unable to load reminders. Please try again.";

                updateSummary();

            });
    }


    //=============================================================
    // SELECT OR DESELECT REMINDER
    //=============================================================

    reminderContainer.addEventListener("click", function (event) {

        // Find the button that was clicked.
        let button = event.target.closest("button");

        // Check whether it is a Select Reminder button.
        if (button && button.dataset.action === "select") {

            // Get the product ID from the button.
            let clickedId = button.dataset.id;

            // Find the reminder using find().
            let clickedReminder = reminders.find(function (reminder) {

                return reminder.id === clickedId;

            });

            // Toggle the selected status.
            if (clickedReminder) {

                clickedReminder.selected = !clickedReminder.selected;

            }

            console.log(clickedReminder);

            // Update the selected counter.
            updateSummary();

            // Update button text and reminder cards.
            updateReminders();

        }

    });


    //=============================================================
    // SELECTED SUMMARY - REDUCE()
    //=============================================================

    function updateSummary() {

        // Count the number of selected reminders using reduce().
        let totalSelected = reminders.reduce(function (total, reminder) {

            if (reminder.selected === true) {

                return total + 1;

            }

            return total;

        }, 0);

        // Display the selected reminder count.
        selectedSummary.textContent =
            "Selected Reminders: " + totalSelected;

    }


    //=============================================================
    // CONVERT DATE
    //=============================================================

    function convertDate(date) {

        // Convert the database date into a timestamp.
        // Timestamps make date sorting easier.
        return new Date(date).getTime();

    }


    //=============================================================
    // FORMAT DATE FOR DISPLAY
    //=============================================================

    function formatDate(date) {

        // Display the date in DD/MM/YYYY format.
        return new Date(date).toLocaleDateString("en-GB");

    }


    //=============================================================
    // SORT AND DISPLAY REMINDERS
    //=============================================================

    function updateReminders() {

        // Create a copy of the original reminders.
        let sortedReminders = [...reminders];

        // Get the selected sorting option.
        let sortValue = sortReminders.value;


        //=========================================================
        // EARLIEST EXPIRY FIRST
        //=========================================================

        if (sortValue === "earliest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(a.expiryDate) -
                    convertDate(b.expiryDate);

            });

        }


        //=========================================================
        // LATEST EXPIRY FIRST
        //=========================================================

        else if (sortValue === "latest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(b.expiryDate) -
                    convertDate(a.expiryDate);

            });

        }


        //=========================================================
        // ALPHABETICAL ORDER
        //=========================================================

        else if (sortValue === "alphabetical") {

            sortedReminders.sort(function (a, b) {

                return a.product.localeCompare(b.product);

            });

        }


        //=========================================================
        // REMOVE PREVIOUSLY DISPLAYED CARDS
        //=========================================================

        while (reminderContainer.firstChild) {

            reminderContainer.removeChild(
                reminderContainer.firstChild
            );

        }


        //=========================================================
        // CHECK WHETHER REMINDERS EXIST
        //=========================================================

        if (sortedReminders.length === 0) {

            reminderContainer.textContent = "No reminders found.";

        }


        //=========================================================
        // DISPLAY REMINDER CARDS
        //=========================================================

        else {

            sortedReminders.forEach(function (reminder) {

                // Create an article for each reminder.
                let article = document.createElement("article");

                article.className = "card-for-reminder";


                // Create product heading.
                let heading = document.createElement("h3");

                heading.textContent = reminder.product;


                // Create expiry date paragraph.
                let paragraph = document.createElement("p");

                paragraph.textContent =
                    "Expiration Date: " + formatDate(reminder.expiryDate);


                // Display warranty status.
                let statusParagraph = document.createElement("p");

                statusParagraph.textContent =
                    "Warranty Status: " + reminder.status;


                // Create Select/Deselect button.
                let button = document.createElement("button");


                // Change button text according to selection.
                if (reminder.selected === true) {

                    button.textContent = "Deselect Reminder";

                }

                else {

                    button.textContent = "Select Reminder";

                }


                // Store product ID and action in data attributes.
                button.dataset.id = reminder.id;

                button.dataset.action = "select";


                // Add elements inside the article.
                article.appendChild(heading);

                article.appendChild(paragraph);

                article.appendChild(statusParagraph);

                article.appendChild(button);


                // Add the article to the reminder container.
                reminderContainer.appendChild(article);

            });

        }

    }


    //=============================================================
    // SORTING EVENT
    //=============================================================

    sortReminders.addEventListener("change", function () {

        updateReminders();

    });


    //=============================================================
    // INITIAL DISPLAY
    //=============================================================

    // Load actual reminder data from the database.
    loadReminders();

});
