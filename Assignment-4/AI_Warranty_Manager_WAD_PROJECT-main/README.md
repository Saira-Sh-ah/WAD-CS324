# AI Warranty and Purchase Manager

An AI-powered web application that helps users manage their product purchases, warranty information, and related documents. The system integrates Artificial Intelligence to assist with document processing and provide intelligent responses to user queries.

## Project Overview

The AI Warranty and Purchase Manager is a full-stack web application developed as a continuation of Web Application Development Assignments 1, 2, and 3.

The application combines frontend technologies, backend development, database management, and AI integration to provide a centralized platform for managing product and warranty information.

## Main Features

- **User Authentication:** User registration and login functionality.
- **Product Management:** Manage product and purchase information.
- **Document Upload:** Upload purchase receipts and warranty documents.
- **AI Document Processing:** Use Google Gemini AI to extract relevant information from uploaded documents.
- **AI Chat Assistant:** Allow users to interact with an AI assistant and receive responses.
- **Dashboard:** View product and warranty-related information.
- **Database Integration:** Store and retrieve application data using MongoDB Atlas.
- **Email Functionality:** Support email-related operations through the backend.
- **Deployment:** Host the application using Vercel.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap (where used)

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Artificial Intelligence
- Google Gemini AI
- AI SDK
- Google AI SDK (`@ai-sdk/google`)

### Other Tools and Libraries
- Multer – File upload handling
- dotenv – Environment variable management
- Git and GitHub – Version control
- Vercel – Deployment

## Project Folder Structure

```text
AI_Warranty_Manager_WAD_Project/
│
├── models/
│
├── node_modules/
│
├── Public/
│   ├── assets/
│   │   └── images/
│   │
│   ├── pages/
│   │   ├── css/
│   │   ├── html/
│   │   └── js/
│   │
│   └── shared/
│       ├── index.css
│       ├── index.js
│       └── markdown.css
│
├── routes/
│   ├── .gitkeep
│   ├── authRoutes.js
│   ├── chatRoutes.js
│   ├── dashboardRoutes.js
│   ├── productRoutes.js
│   └── uploadRoutes.js
│
├── scripts/
│   └── claim-existing-data.js
│
├── utils/
│   └── email.js
│
├── .env
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── server.js
```

## Project Architecture

The application follows a modular structure to separate frontend resources, backend routes, database models, and utility functions.

- **models/** – Contains Mongoose models used to define and interact with database collections.
- **Public/** – Contains frontend resources, including HTML pages, CSS stylesheets, JavaScript files, images, and shared resources.
- **Public/pages/** – Contains individual frontend pages and their corresponding CSS and JavaScript files.
- **Public/shared/** – Contains common frontend JavaScript and CSS used across multiple pages.
- **routes/** – Contains Express route files responsible for handling different application functionalities.
- **scripts/** – Contains additional scripts, including `claim-existing-data.js`.
- **utils/** – Contains reusable utility functions, such as email-related functionality.
- **server.js** – Main backend entry point responsible for configuring and starting the Express application.
- **index.html** – Main HTML entry page.
- **.env** – Stores environment variables and sensitive configuration.
- **package.json** – Contains project dependencies and npm scripts.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Open the Project Directory

```bash
cd AI_Warranty_Manager_WAD_Project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the required configuration.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
```

Add any additional environment variables required by the authentication and email functionality.

**Important:** Never share or upload your actual API keys, database credentials, or other secrets to GitHub.

### 5. Run the Application

Use the development or start command defined in `package.json`.

For example, if the project has a start script:

```bash
npm start
```

Open the local application in your browser using the configured local server address.

## Database Integration

The application uses MongoDB Atlas as its cloud database.

Mongoose is used to establish the database connection and interact with database collections.

The backend handles database operations such as:

- Creating and storing records.
- Retrieving existing information.
- Updating application data.
- Managing product and document-related information.

The MongoDB Atlas connection string is configured through environment variables.

## AI Integration

Google Gemini AI is integrated into the application using the AI SDK and Google AI SDK.

The AI integration supports application functionality such as:

- Processing information from uploaded documents.
- Extracting relevant purchase and warranty details.
- Generating responses to user prompts.
- Returning AI-generated information to the frontend for display.

The backend communicates with the AI model and handles its responses before sending the appropriate results to the frontend.

## Document Upload

The document upload functionality uses Multer to handle files submitted through the frontend.

The general processing flow is:

1. The user selects a document.
2. The frontend sends the document and relevant form information to the backend.
3. The backend receives the uploaded file.
4. The AI integration processes the document when required.
5. Extracted information is returned to the frontend.
6. Relevant information can be stored in MongoDB Atlas.

## Deployment

The application is deployed using Vercel.

The deployment process includes:

1. Push the project code to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the required environment variables in Vercel.
4. Configure the appropriate build and deployment settings.
5. Deploy the application.
6. Test the deployed website, database connection, and AI functionality.

**Note:** The production deployment must use the correct environment variables and backend configuration.

## Security Considerations

- Keep API keys and database credentials inside environment variables.
- Do not expose sensitive credentials in frontend JavaScript.
- Validate uploaded files and user input on the backend.
- Configure appropriate database access permissions.
- Avoid committing the `.env` file to GitHub.

## Version Control

Git and GitHub are used to manage the project's source code and development changes.

## Academic Information

**Course:** Web Application Development

**Assignment:** Assignment 4

**Project:** AI Warranty and Purchase Manager

**Description:** A full-stack web application integrating HTML, CSS, JavaScript, Node.js, Express.js, MongoDB Atlas, and Google Gemini AI, with deployment on Vercel.

## License

This project was developed for academic purposes as part of the Web Application Development course.

## Demo URLs

| Roll No.    | Name             | Vercel URL                             | GitHub URL                            |
|-------------|------------------|----------------------------------------|----------------------------------------
| 04072413004 | Mahnoor          | https://ai-warranty-manager.vercel.app/| https://github.com/SairaShah/AI_Warranty_Manager_WAD_PROJECT|
| 04072413xyz | Asma Waseem      |  https://assignment4-sable.vercel.app/ |https://github.com/AsmaWaseem/WAD-CS324/tree/main/Assignment4|
| 04072413xyz | Syeda Saira Shah | https://ai-warranty-manager-mu.vercel.app/|https://saira-sh-ah.github.io/WAD-CS324/                                       |
