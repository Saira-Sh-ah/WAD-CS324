//========================================================
//=========================Arrays=========================
//========================================================

//Features Cards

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
        description: "All Document at One Place",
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

//Working Details Cards
var workingDetails = [
    {
        title: "Uploaad Documents",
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
        title: "Ask AI Anythng",
        description: "Ask questions about your purchases and warranties."
    },
];

//Nav links Cards

const links = [
    { text: "Home", href: "index.html" },
    { text: "Features", href: "#FeaturesHeading" },
    { text: "How it Works", href: "#HowItWorks" },
    { text: "Contact Us", href: "#" }
];

//
//Buttons Functionality
var Buttons = [
    {
        href: "Login.html",
        id: "LogInBtn",
        text: "LogIn"
    },
    {
        href: "Signup.html",
        id: "SignUpBtn",
        text: "Sign Up"
    }
];



//==================================================================
//=========================DOM Manipulation=========================
//==================================================================

document.addEventListener("DOMContentLoaded", function () {

    //====================Generating Features Cards=====================
    var container = document.getElementById("featuresContainer");
    features.forEach(function (feature) {
        //creating figure
        var figure = document.createElement("figure");
        figure.className = "icon-box";

        //creating image
        var img = document.createElement("img");
        img.dataset.src = "../../assets/images/" + feature.image; //lazy loading of images
        img.alt = feature.title;

        //creating figcaption
        var caption = document.createElement("figcaption");

        //creating heading text
        var title = document.createTextNode(feature.title);

        //creating paragraph
        var paragraph = document.createElement("p");
        paragraph.textContent = feature.description;

        //Adding elemnts inside figure
        caption.appendChild(title);
        caption.appendChild(paragraph);
        figure.appendChild(img);
        figure.appendChild(caption);

        //Adding figure inside main container
        container.appendChild(figure);

    });


    //====================Generating Working Details Cards=====================
    var container1 = document.getElementById("DetailsContainer");
    workingDetails.forEach(function (details) {
        //creating list item
        var listItem = document.createElement("li");

        //creating heading
        var heading = document.createElement("strong");
        heading.textContent = details.title;

        //creating paragraph
        var paragraph = document.createElement("p");
        paragraph.textContent = details.description;

        //Adding heading and paragraph inside list item
        listItem.appendChild(heading);
        listItem.appendChild(paragraph);

        //Adding list item inside main container
        container1.appendChild(listItem);
    });

    //====================Generating Nav Links=====================
    const nav = document.getElementById("navLinks");

    links.forEach(function (link) {

        const li = document.createElement("li");
        const a = document.createElement("a");

        a.textContent = link.text;
        a.href = link.href;

        li.appendChild(a);

        nav.appendChild(li);

    });

    //====================Generating Buttons=====================
    var buttonContainer = document.getElementById("authLink");
    Buttons.forEach(function (button) {

        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = button.href;

        const btn = document.createElement("button");
        btn.id = button.id;
        btn.textContent = button.text;

        a.appendChild(btn);
        li.appendChild(a);
        buttonContainer.appendChild(li);

    });

    function createFooter() {
        const footerContainer = document.getElementById("footer-container");
        const footer = document.createElement("footer");
        footer.className = "footer";
        const footerText = document.createElement("p");
        footerText.textContent = "© 2026 AI Warranty And Purchase Manager. All rights reserved.";

        //icons
        const socialIcons = document.createElement("div");
        socialIcons.className = "social-icons";

        const socialLinks = [
            { name: "Facebook", url: "#", image: "facebook.png" },
            { name: "Twitter", url: "#", image: "twitter.png" },
            { name: "Instagaram", url: "#", image: "instagram.png" },
            { name: "Youtube", url: "#", image: "youtube.png" }
        ];
        socialLinks.forEach(function (item) {
            const link = document.createElement("a");
            link.href = item.url;
            link.target = "_blank";
            const image = document.createElement("img");
            image.src = "../../assets/images/" + item.image;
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


    // Check images AFTER creating all feature cards
    lazyLoadImages();

    window.addEventListener("scroll", lazyLoadImages);
    window.addEventListener("resize", lazyLoadImages);
});


//=========================Lazy Loading=========================

function lazyLoadImages() {

    var images = document.querySelectorAll("img[data-src]");

    images.forEach(function (img) {

        var imagePosition = img.offsetTop;

        var parent = img.offsetParent;

        while (parent != null) {
            imagePosition = imagePosition + parent.offsetTop;
            parent = parent.offsetParent;
        }

        var scrollPosition = window.scrollY;
        var screenHeight = window.innerHeight;

        if (imagePosition < scrollPosition + screenHeight &&
            imagePosition + img.offsetHeight > scrollPosition) {

            console.log("LOADING:", img.alt);

            img.src = img.dataset.src;
            img.removeAttribute("data-src");

            console.log("Image source:", img.src);

        }
        else {
            console.log("NOT LOADING:", img.alt);
        }


    });

}

