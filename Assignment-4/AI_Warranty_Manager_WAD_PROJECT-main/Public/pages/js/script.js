
// ================================
// Features Cards
// ================================

var features = [
    {
        title: "AI Extraction",
        description: "Automatically Reads and Extracts Important Details",
        image: "ai-extraction.png"
    },
    {
        title: "Warranty Reminders",
        description: "Notifies Important Reminders Regarding Your Warranty",
        image: "warranty.png"
    },
    {
        title: "Organized Storage",
        description: "All Documents at One Place",
        image: "organized.png"
    },
    {
        title: "Search Filter",
        description: "Easily Find Your Documents",
        image: "magnifyingGlass.png"
    },
    {
        title: "Secure and Private",
        description: "Your Data is Stored Securely",
        image: "security.png"
    },
    {
        title: "Easy Access",
        description: "View and Download Documents Anytime",
        image: "easy.png"
    }
];


// ================================
// How It Works Details
// ================================

var workingDetails = [
    {
        title: "Upload Documents",
        description: "Upload your receipts, invoices and warranty cards."
    },
    {
        title: "AI Extract Details",
        description: "AI automatically extracts important information."
    },
    {
        title: "Review and Save",
        description: "Check the extracted information and save it securely."
    },
    {
        title: "Get Reminders",
        description: "Receive reminders before your warranty expires."
    },
    {
        title: "Ask AI Anything",
        description: "Ask questions about your purchases and warranties."
    }
];


// ================================
// Navigation Links
// ================================

const links = [
    {
        text: "Home",
        href: "/"
    },
    {
        text: "Features",
        href: "/#FeaturesHeading"
    },
    {
        text: "How it Works",
        href: "/#HowItWorks"
    },
    {
        text: "Contact Us",
        href: "/#footer-container"
    }
];


// ================================
// Login and Signup Buttons
// ================================

var Buttons = [
    {
        href: "/login",
        id: "LogInBtn",
        text: "Login"
    },
    {
        href: "/signup",
        id: "SignUpBtn",
        text: "Sign Up"
    }
];


// ================================
// Main DOM Content
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // Features Cards
    var container = document.getElementById("featuresContainer");

    if (container) {
        features.forEach(function (feature) {

            var figure = document.createElement("figure");
            figure.className = "icon-box";

            var img = document.createElement("img");

            // Correct image path
            img.dataset.src = "/assets/images/" + feature.image;
            img.alt = feature.title;

            var caption = document.createElement("figcaption");

            var title = document.createTextNode(feature.title);

            var paragraph = document.createElement("p");
            paragraph.textContent = feature.description;

            caption.appendChild(title);
            caption.appendChild(paragraph);

            figure.appendChild(img);
            figure.appendChild(caption);

            container.appendChild(figure);
        });
    }


    // How It Works Details
    var container1 = document.getElementById("DetailsContainer");

    if (container1) {
        workingDetails.forEach(function (details) {

            var listItem = document.createElement("li");

            var heading = document.createElement("strong");
            heading.textContent = details.title;

            var paragraph = document.createElement("p");
            paragraph.textContent = details.description;

            listItem.appendChild(heading);
            listItem.appendChild(paragraph);

            container1.appendChild(listItem);
        });
    }


    // Navigation Bar
    const nav = document.getElementById("navLinks");

    if (nav) {
        links.forEach(function (link) {

            const li = document.createElement("li");

            const a = document.createElement("a");
            a.textContent = link.text;
            a.href = link.href;

            li.appendChild(a);
            nav.appendChild(li);
        });
    }


    // Login and Signup Buttons
    var buttonContainer = document.getElementById("authLink");

    if (buttonContainer) {
        Buttons.forEach(function (button) {

            const li = document.createElement("li");

            const a = document.createElement("a");
            a.href = button.href;

            const btn = document.createElement("button");
            btn.id = button.id;
            btn.textContent = button.text;
            btn.type = "button";

            a.appendChild(btn);
            li.appendChild(a);

            buttonContainer.appendChild(li);
        });
    }


    // ================================
    // Footer
    // ================================

    function createFooter() {

        const footerContainer = document.getElementById("footer-container");

        if (!footerContainer) {
            return;
        }

        const footer = document.createElement("footer");
        footer.className = "footer";

        const footerText = document.createElement("p");

        footerText.textContent =
            "© 2026 AI Warranty And Purchase Manager. All rights reserved.";

        const socialIcons = document.createElement("div");
        socialIcons.className = "social-icons";

        const socialLinks = [
            {
                name: "Facebook",
                url: "#",
                image: "facebook.png"
            },
            {
                name: "Twitter",
                url: "#",
                image: "twitter.png"
            },
            {
                name: "Instagram",
                url: "#",
                image: "instagram.png"
            },
            {
                name: "YouTube",
                url: "#",
                image: "youtube.png"
            }
        ];

        socialLinks.forEach(function (item) {

            const link = document.createElement("a");

            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const image = document.createElement("img");

            // Correct image path
            image.src = "/assets/images/" + item.image;

            image.alt = item.name;
            image.width = 30;
            image.height = 30;

            link.appendChild(image);
            socialIcons.appendChild(link);
        });

        footer.appendChild(footerText);
        footer.appendChild(socialIcons);

        footerContainer.appendChild(footer);
    }

    createFooter();


    // ================================
    // Lazy Loading Images
    // ================================

    lazyLoadImages();

    window.addEventListener("scroll", lazyLoadImages);
    window.addEventListener("resize", lazyLoadImages);

});


// ================================
// Lazy Loading Function
// ================================

function lazyLoadImages() {

    var images = document.querySelectorAll("img[data-src]");

    images.forEach(function (img) {

        var imagePosition = img.offsetTop;

        var parent = img.offsetParent;

        while (parent != null) {

            imagePosition += parent.offsetTop;
            parent = parent.offsetParent;

        }

        var scrollPosition = window.scrollY;
        var screenHeight = window.innerHeight;

        if (
            imagePosition < scrollPosition + screenHeight &&
            imagePosition + img.offsetHeight > scrollPosition
        ) {

            console.log("LOADING:", img.alt);

            img.src = img.dataset.src;

            img.removeAttribute("data-src");

            console.log("Image source:", img.src);

        } else {

            console.log("NOT LOADING:", img.alt);

        }

    });

}
