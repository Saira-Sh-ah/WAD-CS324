# Assignment 3 – Warranty Management System

## Introduction

Assignment 3 is an extension of our Assignment 2 Warranty Management System. In Assignment 2, we developed the structure and design of our website using HTML and CSS.

In Assignment 3, we continued working on the project by implementing JavaScript to add functionality and interactivity. We improved the navigation menu and added search and filter functionality.

## Folder Structure

```text
Assignment3/
│
├── assets/
│   └── images/
│       ├── .gitkeep
│       ├── ai-extraction.png
│       ├── cross.png
│       ├── easy.png
│       ├── email.png
│       ├── facebook.png
│       ├── FullName.png
│       ├── instagram.png
│       ├── logo image.jpeg
│       ├── magnifyingGlass.png
│       ├── notification.png
│       ├── o.png
│       ├── organized.png
│       ├── profile.png
│       ├── security.png
│       ├── twitter.png
│       ├── warranty.png
│       └── youtube.png
│
├── bonuses/
│
├── formValidation/
│   ├── .gitkeep
│   ├── 004_Mahnoor.html
│   ├── 004_Mahnoor.css
│   ├── 004_Mahnoor.js
│   ├── 009_Asma.html
│   ├── 009_Asma.css
│   └── 009_Asma.js
│
├── pages/
│   ├── css/
│   │   ├── .gitkeep
│   │   ├── style1.css
│   │   ├── stylesheet.css
│   │   └── WWD.css
│   │
│   ├── html/
│   │   ├── .gitkeep
│   │   ├── dashboard.html
│   │   ├── index.html
│   │   ├── Login.html
│   │   ├── My products.html
│   │   ├── Reminders.html
│   │   ├── search and filter
│   │   ├── SignUp.html
│   │   └── UploadDocuments
│   │
│   └── js/
│       ├── .gitkeep
│       ├── dashboard.js
│       ├── products.js
│       ├── Reminders.js
│       ├── script.js
│       ├── SignUp.js
│       └── UploadDocuments.js
│
├── index.css
├── index.html
├── index.js
└── README.md
```

## Demo URLs

| Roll No.    | Name             | Role   | Vercel URL                             | GitHub URL |
|-------------|------------------|--------|----------------------------------------|----------------------------------------
| 04072413004 | Mahnoor          | Leader |                                        |                                       |
| 04072413xyz | Asma Waseem      | Member |                                        |                                       |
| 04072413xyz | Syeda Saira Shah | Member |                                        |                                       |

## Contributions

### Part 1

**i. Dynamic Content Rendering**

- **Mahnoor:** Worked on dynamic rendering of product information using JavaScript arrays and DOM manipulation. Implemented the shared responsive navigation bar with an interactive hamburger menu. Implemented lazy loading for website images using custom `data-src` attributes and scroll/resize events.
- **Asma:** Worked on dynamic rendering of feature cards, work details cards, navigation and authorization links in `index.html`, and input fields in `SignUp.html` using JavaScript arrays and DOM manipulation.
- **Saira:** Implemented dynamic rendering of dashboard summary cards and reminder information using JavaScript arrays, objects, and DOM manipulation. Used JavaScript to create and display elements dynamically, update card information, and organize website content without hardcoding all elements in HTML.

**ii. Navigation Menu and Shared Components**

- **Mahnoor:** Designed and developed the centralized dynamic navbar and footer using JavaScript. Implemented the responsive hamburger menu with JavaScript event listeners and CSS classes to show and hide navigation links on mobile screens. Also provided the reusable component for integration across all website pages.
- **Asma:**
- **Saira:** Integrated the centralized navigation bar and footer into the website pages and worked on maintaining consistent navigation across different pages. Updated HTML files to load the shared JavaScript functionality and ensured that page-specific content remained compatible with the reusable components.

**iii. Lazy Loading**

- **Asma:** Implemented lazy loading on feature cards in `index.html` using custom `data-src` attributes and frame events (scroll and resize) so images load dynamically as they enter the viewport in `script.js`.

### Part 2

**i. Array Methods and Event Delegation**
   **Mahnoor:** Implemented product search and filtering functionality using JavaScript .filter() and arrow functions. Added search and category-based filtering to dynamically display matching products and show a message when no products are found. 
- **Asma:** Implemented data filtering (`.filter()`), data sorting (`.sort()`), and event delegation with summary calculation (`.find()` and `.reduce()`) on `Reminders.html` in `Reminders.js`.

  **Saira:**- Data filtering was implemented using a search input.
  Implemented JavaScript functionality for the Reminders page using arrays of objects and DOM manipulation. Worked with array methods such as find(), filter(), sort(), and reduce() to manage reminder data, organize reminders, and calculate selected reminder information.
 
 
**ii.**
- **Mahnoor:** Implemented product sorting functionality using .sort() with custom comparator functions, allowing users to arrange products according to different criteria.
- **Asma:** - Data sorting was implemented in three ways: earliest, latest, and A–Z.
- **Saira:** **Saira:** Implemented sorting functionality on the Reminders page using JavaScript. Users can sort reminders by earliest date, latest date, and alphabetical order. 

**iii.**
- **Mahnoor:** Implemented event delegation to handle product interactions through a parent container. Used .find() to locate selected products from the array and .reduce() to calculate and display summary information dynamically.
- **Asma:** - For event delegation, a counter was created along with one button on each reminder. When reminders are selected, the counter displays the number of selected reminders, and when a reminder is deselected, the counter decreases.

- **Saira:**Saira: Implemented event delegation for reminder selection and on dashboard page using event listeners and DOM traversal. Added selection buttons to reminder cards and implemented a dynamic counter that updates when reminders are selected or deselected. Used JavaScript to calculate and display the total number of selected reminders.

### Part 3 – Form Validation

This part was completed individually by each group member. Every member created their own domain-relevant form and implemented JavaScript client-side validation.

- **Mahnoor (004):** Created a Hunter Registration Form inspired by Solo Leveling, featuring hunter details, levels, ranks, classes, and guild information.
- **Asma Waseem (009):** Created a responsive personal information form using HTML, CSS, and JavaScript. The form collects seven types of information about the user: name, email, age, phone number, gender, city, and interests. Two regular expressions were used to validate email addresses and Pakistani phone numbers. JavaScript event listeners and DOM manipulation were used to validate inputs and display error messages, while CSS media queries make the form responsive on different screen sizes.
- **Syeda Saira Shah (030):**Created a domain-relevant form using HTML, CSS, and JavaScript. Implemented client-side form validation using JavaScript event listeners, conditional checks, and DOM manipulation to validate user input and display appropriate error messages. Designed the form styling using CSS and ensured the form provides clear feedback to users when input is invalid or required fields are missing.

### Part 4 – Project Organization and Deployment

**i. Folder Structure**

- **Mahnoor (004):** Created and organized the Assignment 3 folder structure according to the given requirements. Arranged the project files into separate folders for images, form validation, HTML pages, CSS, and JavaScript to maintain a clear and organized structure. Other group members added their respective files to the assigned folders.

**ii. README Documentation**

- Each group member added their respective project description, contributions, and relevant information to the README.

**iii. Deployment**

- Each member deployed their project on Vercel and checked that the website pages, styles, scripts, and images were working correctly. Both GitHub repository and Vercel deployment links were added to the README table for each member.

## Bonus

### Bonus 1 – GitHub Collaboration

Mahnoor acted as the Group Leader and created the main GitHub repository. Asma and Saira contributed to the project by working on separate branches and submitting Pull Requests to the main repository.

We followed an open-source collaboration workflow using:

1. Repository forking and cloning.
2. Creating feature branches.
3. Making commits and pushing changes.
4. Creating Pull Requests for review and merging.
5. Maintaining the same project folder structure.
