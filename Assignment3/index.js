function createHeader(){
        const header = document.createElement("header");
        header.className = "top-header";
        const brand = document.createElement("a");
        brand.href= "../html/index.html";
        brand.className = "brand";
        
        //logo
        const logo=document.createElement("img");
        logo.src="../../assets/images/logo image.jpeg";
        logo.alt="Logo";
        logo.className="logo-image";
        
        // website name
        const websiteName=document.createElement("span");
        websiteName.textContent="AI Warranty And Purchase Manager";
        brand.appendChild(logo);
        brand.appendChild(websiteName);
        
        //search form
        const searchForm=document.createElement("form");
        searchForm.className="top-search";
        searchForm.action="#";
        searchForm.method="get";
        
        //search input
        const searchInput=document.createElement("input");
        searchInput.type="search";
        searchInput.id="search";
        searchInput.name="search";
        searchInput.placeholder="Search products...";
        
        //search button
        const searchButton=document.createElement("button");
        searchButton.type="submit";
        searchButton.textContent="Search";
        searchForm.appendChild(searchInput);
        searchForm.appendChild(searchButton);
        
        //user area
        const userArea=document.createElement("div");
        userArea.className="user-area";
        //notification
        const notification=document.createElement("a");
        notification.href="#";
        notification.className="user-link";
        const notificationImage=document.createElement("img");
        notificationImage.src="../../assets/images/notification.png";
        notificationImage.alt="Notification";
        notificationImage.className="header-icon";
        const notificationText=document.createElement("span");
        notificationText.textContent="Notifications";
        notification.appendChild(notificationImage);
        notification.appendChild(notificationText);
        
        //profile
        const profile=document.createElement("a");
        profile.href="#";
        profile.className="user-link";
        const profileImage= document.createElement("img");
        profileImage.src="../../assets/images/profile.png";
        profileImage.alt="Profile";
        profileImage.className="header-icon";
        const profileText=document.createElement("span");
        profileText.textContent="Profile";
        profile.appendChild(profileImage);
        profile.appendChild(profileText);

        userArea.appendChild(notification);
        userArea.appendChild(profile);
        header.appendChild(brand);
        header.appendChild(searchForm);
        header.appendChild(userArea);
        return header;
}
//sidebar menu
function createSidebar(){
    const sidebar=document.createElement("aside");
    sidebar.className="sidebar";

    //Hamburger burger
    const menuButton=document.createElement("button");
    menuButton.className="menu-button";
    menuButton.textContent="☰";

    //Navigation
    const nav=document.createElement("nav");
    const links=[
        {name:"Dashboard", url: "dashboard.html"}, {name:"My Products", url: "My products.html"}, 
        {name:"Upload Documents", url: "UploadDocuments.html"}, {name:"Search and Filter", url: "search and filter.html"},
        {name:"Reminders", url: "Reminders.html"}, {name:"Profile", url: "profile.html"}   
    ];
    links.forEach(function(item){
        const link=document.createElement("a");
        link.href=item.url;
        link.textContent=item.name;
        nav.appendChild(link);
    });
    const logoutButton=document.createElement("a");
    logoutButton.href="#";
    logoutButton.className="logout";
    logoutButton.textContent="logout";

    //hamburger functionality
    menuButton.addEventListener("click", function(){
        nav.classList.toggle("active");
    });
    sidebar.appendChild(menuButton);
    sidebar.appendChild(nav);
    sidebar.appendChild(logoutButton);
    return sidebar;
}
// footer
function createFooter(){
    const footer=document.createElement("footer");
    footer.className="footer";
    const footerText=document.createElement("p");
    footerText.textContent= "© 2026 AI Warranty And Purchase Manager. All rights reserved.";

    //icons
    const socialIcons=document.createElement("div");
    socialIcons.className="social-icons";

    const socialLinks=[
        {name:"Facebook", url: "#", image: "facebook.png"}, 
        {name:"Twitter", url: "#", image: "twitter.png"}, 
        {name:"Instagaram", url: "#", image: "instagram.png"}, 
        {name:"Youtube", url: "#", image: "youtube.png"}
    ];
    socialLinks.forEach(function(item){
        const link=document.createElement("a");
        link.href=item.url;
        link.target="_blank";
        const image= document.createElement("img");
        image.src="../../assets/images/" + item.image;
        image.alt=item.name;
        image.width = 30;
        image.height = 30;
        link.appendChild(image);
        socialIcons.appendChild(link);
    });
    footer.appendChild(footerText);
    footer.appendChild(socialIcons);
    return footer;
}

function loadComponents(){
    const headerContainer=document.getElementById("header-container");
    const sidebarContainer=document.getElementById("sidebar-container");
    const footerContainer=document.getElementById("footer-container");

    if(headerContainer){
        headerContainer.appendChild(createHeader());
    }
    if(sidebarContainer){
        sidebarContainer.appendChild(createSidebar());
    }
    if(footerContainer){
        footerContainer.appendChild(createFooter());
    }
}
//load wait
document.addEventListener("DOMContentLoaded", function(){
    loadComponents();
});