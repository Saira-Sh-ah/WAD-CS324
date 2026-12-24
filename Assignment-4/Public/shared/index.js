
// =====================================================
// HEADER COMPONENT
// =====================================================

function createHeader() {

    const header = document.createElement("header");
    header.className = "top-header";

    const brand = document.createElement("a");
    brand.href = "/pages/html/index.html";
    brand.className = "brand";

    // Logo
    const logo = document.createElement("img");
    logo.src = "/assets/images/logo image.jpeg";
    logo.alt = "Logo";
    logo.className = "logo-image";

    // Website name
    const websiteName = document.createElement("span");
    websiteName.textContent = "AI Warranty And Purchase Manager";

    brand.appendChild(logo);
    brand.appendChild(websiteName);

    // Search form
    const searchForm = document.createElement("form");
    searchForm.className = "top-search";
    searchForm.action = "#";
    searchForm.method = "get";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "search";
    searchInput.name = "search";
    searchInput.placeholder = "Search products...";

    const searchButton = document.createElement("button");
    searchButton.type = "submit";
    searchButton.textContent = "Search";

    searchForm.appendChild(searchInput);
    searchForm.appendChild(searchButton);

    // User area
    const userArea = document.createElement("div");
    userArea.className = "user-area";

    // Notification
    const notification = document.createElement("a");
    notification.href = "/Reminders.html";
    notification.className = "user-link";

    const notificationImage = document.createElement("img");
    notificationImage.src = "/assets/images/notification.png";
    notificationImage.alt = "Notification";
    notificationImage.className = "header-icon";

    const notificationText = document.createElement("span");
    notificationText.textContent = "Notifications";

    notification.appendChild(notificationImage);
    notification.appendChild(notificationText);

    // Profile
    const profile = document.createElement("a");
    profile.href = "#";
    profile.className = "user-link";

    const profileImage = document.createElement("img");
    profileImage.src = "/assets/images/profile.png";
    profileImage.alt = "Profile";
    profileImage.className = "header-icon";

    const profileText = document.createElement("span");
    profileText.textContent = "Profile";

    profile.appendChild(profileImage);
    profile.appendChild(profileText);

    userArea.appendChild(notification);
    userArea.appendChild(profile);

    header.appendChild(brand);
    header.appendChild(searchForm);
    header.appendChild(userArea);

    return header;
}


// =====================================================
// SIDEBAR COMPONENT
// =====================================================

function createSidebar() {

    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";

    // Hamburger menu button
    const menuButton = document.createElement("button");
    menuButton.className = "menu-button";
    menuButton.type = "button";
    menuButton.textContent = "☰";

    // Navigation links
    const nav = document.createElement("nav");

    const links = [
        { name: "Dashboard", url: "/pages/html/dashboard.html" },
        { name: "My Products", url: "/pages/html/My products.html" },
        { name: "Upload Documents", url: "/pages/html/UploadDocuments.html" },
        { name: "Search and Filter", url: "/pages/html/search and filter.html" },
        { name: "Reminders", url: "/pages/html/Reminders.html" },
        { name: "Profile", url: "/pages/html/profile.html" }
    ];

    links.forEach(function(item) {

        const link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.name;

        nav.appendChild(link);

    });

    // Logout link
    const logoutButton = document.createElement("a");
    logoutButton.href = "/logout";
    logoutButton.className = "logout";
    logoutButton.textContent = "logout";

    // Hamburger functionality
    menuButton.addEventListener("click", function() {

        nav.classList.toggle("active");

    });

    sidebar.appendChild(menuButton);
    sidebar.appendChild(nav);
    sidebar.appendChild(logoutButton);

    return sidebar;
}


// =====================================================
// FOOTER COMPONENT
// =====================================================

function createFooter() {

    const footer = document.createElement("footer");
    footer.className = "footer";

    const footerText = document.createElement("p");

    footerText.textContent =
        "© 2026 AI Warranty And Purchase Manager. All rights reserved.";

    // Social media icons
    const socialIcons = document.createElement("div");
    socialIcons.className = "social-icons";

    const socialLinks = [
        { name: "Facebook", url: "#", image: "facebook.png" },
        { name: "Twitter", url: "#", image: "twitter.png" },
        { name: "Instagram", url: "#", image: "instagram.png" },
        { name: "Youtube", url: "#", image: "youtube.png" }
    ];

    socialLinks.forEach(function(item) {

        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";

        const image = document.createElement("img");
        image.src = "/assets/images/" + item.image;
        image.alt = item.name;
        image.width = 30;
        image.height = 30;

        link.appendChild(image);
        socialIcons.appendChild(link);

    });

    footer.appendChild(footerText);
    footer.appendChild(socialIcons);

    return footer;
}


// =====================================================
// LOAD SHARED WEBSITE COMPONENTS
// =====================================================

function loadComponents() {

    const headerContainer =
        document.getElementById("header-container");

    const sidebarContainer =
        document.getElementById("sidebar-container");

    const footerContainer =
        document.getElementById("footer-container");

    // Load header
    if (headerContainer) {
        headerContainer.appendChild(createHeader());
    }

    // Load sidebar
    if (sidebarContainer) {
        sidebarContainer.appendChild(createSidebar());
    }

    // Load footer
    if (footerContainer) {
        footerContainer.appendChild(createFooter());
    }

    // Add chatbot to the current page.
    document.body.appendChild(createChatbot());
}


// =====================================================
// AI CHATBOT COMPONENT
// =====================================================

function createChatbot() {

    // Store conversation history during the current page session.
    let conversation = [];

    // Main chatbot container
    const chatbot = document.createElement("div");
    chatbot.className = "chatbot";

    // =================================================
    // FLOATING CHAT BUTTON
    // =================================================

    const chatButton = document.createElement("button");

    chatButton.className = "chatbot-button";
    chatButton.type = "button";
    chatButton.textContent = "💬";

    chatButton.setAttribute(
        "aria-label",
        "Open AI chatbot"
    );

    // =================================================
    // CHAT WINDOW
    // =================================================

    const chatWindow = document.createElement("section");

    chatWindow.className = "chatbot-window";
    chatWindow.hidden = true;

    // =================================================
    // CHAT HEADER
    // =================================================

    const chatHeader = document.createElement("div");
    chatHeader.className = "chatbot-header";

    const chatTitle = document.createElement("h3");
    chatTitle.textContent = "AI Warranty Assistant";

    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.className = "chatbot-close";

    closeButton.setAttribute(
        "aria-label",
        "Close chatbot"
    );

    chatHeader.appendChild(chatTitle);
    chatHeader.appendChild(closeButton);

    // =================================================
    // CHAT MESSAGES AREA
    // =================================================

    const messagesArea = document.createElement("div");
    messagesArea.className = "chatbot-messages";

    // Welcome message
    const welcomeMessage = document.createElement("div");

    welcomeMessage.className =
        "chat-message bot-message";

    welcomeMessage.textContent =
        "Hello! I am your AI Warranty Assistant. Ask me about your products, warranties or uploaded documents.";

    messagesArea.appendChild(welcomeMessage);

    // =================================================
    // CHAT INPUT FORM
    // =================================================

    const chatForm = document.createElement("form");
    chatForm.className = "chatbot-form";

    const chatInput = document.createElement("input");

    chatInput.type = "text";
    chatInput.placeholder = "Ask anything...";
    chatInput.required = true;
    chatInput.maxLength = 1000;

    const sendButton = document.createElement("button");

    sendButton.type = "submit";
    sendButton.textContent = "Send";

    chatForm.appendChild(chatInput);
    chatForm.appendChild(sendButton);

    // Add all sections to the chat window
    chatWindow.appendChild(chatHeader);
    chatWindow.appendChild(messagesArea);
    chatWindow.appendChild(chatForm);

    chatbot.appendChild(chatButton);
    chatbot.appendChild(chatWindow);

    // =================================================
    // OPEN CHATBOT
    // =================================================

    chatButton.addEventListener("click", function() {

        chatWindow.hidden = !chatWindow.hidden;

        if (!chatWindow.hidden) {
            chatInput.focus();
        }

    });

    // =================================================
    // CLOSE CHATBOT
    // =================================================

    closeButton.addEventListener("click", function() {

        chatWindow.hidden = true;

    });

    // =================================================
    // DISPLAY A CHAT MESSAGE
    // =================================================
// =====================================================
// DISPLAY A CHAT MESSAGE
// =====================================================

function displayMessage(message, sender) {

    const messageElement = document.createElement("div");

    if (sender === "user") {

        // User messages are displayed as plain text.
        messageElement.className =
            "chat-message user-message";

        messageElement.textContent = message;

    } else {

        // AI messages support Markdown formatting.
        messageElement.className =
            "chat-message bot-message markdown-body";

        // Check whether Markdown libraries are loaded.
        if (
            typeof marked === "undefined" ||
            typeof marked.parse !== "function" ||
            typeof DOMPurify === "undefined"
        ) {

            // Fallback: display plain text.
            messageElement.textContent = message;

        } else {

            // Remove unnecessary escape characters before
            // Markdown formatting symbols.
            const cleanedMessage = message.replace(
                /\\(?=[*#`_\[\]()])/g,
                ""
            );

            // Convert Markdown into HTML.
            const formattedHTML = marked.parse(cleanedMessage);

            // Sanitize generated HTML for security.
            const safeHTML = DOMPurify.sanitize(formattedHTML);

            // Display the formatted AI response.
            messageElement.innerHTML = safeHTML;
        }
    }

    // Add message to the chat window.
    messagesArea.appendChild(messageElement);

    // Automatically scroll to the latest message.
    messagesArea.scrollTop = messagesArea.scrollHeight;

    return messageElement;
}


    // =================================================
    // SEND MESSAGE TO EXPRESS AND GEMINI AI
    // =================================================

    chatForm.addEventListener("submit", async function(event) {

        // Prevent the form from refreshing the page.
        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) {
            return;
        }

        // Display the user's question.
        displayMessage(message, "user");

        chatInput.value = "";

        // Disable input while waiting for the AI response.
        sendButton.disabled = true;
        chatInput.disabled = true;

        // Temporary loading message.
        const loadingMessage = displayMessage(
            "Thinking...",
            "bot"
        );

        try {

            // Send the question and previous conversation to Express.
            const response = await fetch("/api/chat", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: message,
                    history: conversation
                })

            });

            // Convert server response into a JavaScript object.
            const data = await response.json();

            // Check for server errors.
            if (!response.ok || !data.success) {

                throw new Error(
                    data.message || "Unable to get AI response."
                );

            }

            // Remove temporary loading message.
            loadingMessage.remove();

            // Display AI response.
            displayMessage(data.reply, "bot");

            // Save messages for future follow-up questions.
            conversation.push({
                role: "user",
                content: message
            });

            conversation.push({
                role: "assistant",
                content: data.reply
            });

            // Keep only the latest 10 messages.
            conversation = conversation.slice(-10);

        } catch (error) {

            console.error("Chatbot error:", error);

            loadingMessage.textContent =
                "Sorry, something went wrong. Please try again.";

        } finally {

            // Enable input controls again.
            sendButton.disabled = false;
            chatInput.disabled = false;

            chatInput.focus();

        }

    });

    return chatbot;
}


// =====================================================
// LOAD COMPONENTS WHEN PAGE IS READY
// =====================================================

document.addEventListener("DOMContentLoaded", function() {

    loadComponents();

});
