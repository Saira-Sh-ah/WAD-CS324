import dns from "node:dns";

// Use public DNS servers for MongoDB Atlas SRV lookup
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import session from "express-session";
import MongoStore from "connect-mongo";
import path from "path";
import { fileURLToPath } from "url";

// Import database models
import User from "./models/User.js";

// Import backend routes
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import documentRoutes from "./routes/uploadRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();
// connection is not HTTPS and never sends the secure login cookie.
app.set("trust proxy", 1);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================================================
// BASIC MIDDLEWARE
// ================================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================================
// SESSION CONFIGURATION
// ================================================

app.use(
    session({
        name: "connect.sid",
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI,
            collectionName: "sessions",
            ttl: 60 * 60 * 24 * 30
        }),

        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24 * 30
        }
    })
);

// ================================================
// AUTHENTICATION MIDDLEWARE
// ================================================

async function requireAuth(req, res, next) {
    try {
        // Check whether a session exists
        if (!req.session || !req.session.userId) {
            return handleUnauthorized(req, res);
        }

        // Verify that the user still exists in MongoDB
        const user = await User.findById(req.session.userId);

        if (!user) {
            return req.session.destroy((error) => {
                if (error) {
                    console.error("Session destruction error:", error);
                }

                res.clearCookie("connect.sid");

                return handleUnauthorized(req, res);
            });
        }

        // User is authenticated
        req.user = user;
        next();

    } catch (error) {
        console.error("Authentication error:", error);
        return res.status(500).json({
            message: "Authentication failed."
        });
    }
}

// Handle unauthorized access
function handleUnauthorized(req, res) {
    const isApiRequest =
        req.originalUrl.startsWith("/api/") ||
        req.originalUrl.startsWith("/documents") ||
        req.originalUrl.startsWith("/dashboard/");

    if (isApiRequest) {
        return res.status(401).json({
            message: "Please log in to access this resource."
        });
    }

    return res.redirect("/login");
}

// ================================================
// PROTECT DIRECT HTML FILE ACCESS
// ================================================

// Pages accessible without logging in
const publicPages = [
    "index.html",
    "Login.html",
    "SignUp.html",
    "forgot-password.html",
    "reset-password.html"
];

app.use("/pages/html", (req, res, next) => {
    const requestedPage = path.basename(req.path);

    if (publicPages.includes(requestedPage)) {
        return next();
    }

    return requireAuth(req, res, next);
});

// ================================================
// STATIC FILES
// ================================================

// Serve frontend HTML, CSS and JavaScript
app.use(
    "/pages",
    express.static(path.join(__dirname, "Public", "pages"))
);

// Serve images and other assets
app.use(
    "/assets",
    express.static(path.join(__dirname, "Public", "assets"))
);

// Serve shared header, sidebar, footer and chatbot
app.use(
    "/shared",
    express.static(path.join(__dirname, "Public", "shared"))
);

// ================================================
// BACKEND API ROUTES
// ================================================

// Authentication: Login, Signup, Forgot Password, Reset Password
app.use("/api/auth", authRoutes);

// Document upload and AI extraction
app.use("/documents", requireAuth, documentRoutes);

// Dashboard API
app.use("/dashboard", requireAuth, dashboardRoutes);

// AI Chatbot
app.use("/api/chat", requireAuth, chatRoutes);

// My Products and Search & Filter
app.use("/api/products", requireAuth, productRoutes);

// ================================================
// FRONTEND PAGE ROUTES
// ================================================

// Homepage
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "index.html")
    );
});

// Signup page
app.get("/signup", (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "SignUp.html")
    );
});

// ================================================
// LOGIN PAGE WITH SESSION VALIDATION
// ================================================

app.get("/login", async (req, res) => {
    try {
        // Check whether a session already exists
        if (req.session && req.session.userId) {

            // Verify that the user still exists
            const user = await User.findById(req.session.userId);

            if (user) {
                return res.redirect("/dashboard.html");
            }

            // Delete invalid session
            return req.session.destroy((error) => {
                if (error) {
                    console.error("Session destruction error:", error);
                    return res.status(500).send("Something went wrong.");
                }

                res.clearCookie("connect.sid");

                return res.sendFile(
                    path.join(
                        __dirname,
                        "Public",
                        "pages",
                        "html",
                        "Login.html"
                    )
                );
            });
        }

        // No active session: display login page
        return res.sendFile(
            path.join(__dirname, "Public", "pages", "html", "Login.html")
        );

    } catch (error) {
        console.error("Login page error:", error);
        return res.status(500).send("Something went wrong.");
    }
});

// ================================================
// FORGOT AND RESET PASSWORD PAGES
// ================================================

// Forgot Password
app.get("/forgot-password", (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "Public",
            "pages",
            "html",
            "forgot-password.html"
        )
    );
});

// Reset Password
app.get("/reset-password/:token", (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "Public",
            "pages",
            "html",
            "reset-password.html"
        )
    );
});

// ================================================
// PROTECTED FRONTEND PAGES
// ================================================

// Dashboard
app.get("/dashboard.html", requireAuth, (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "dashboard.html")
    );
});

// Upload Documents
app.get("/UploadDocuments.html", requireAuth, (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "Public",
            "pages",
            "html",
            "UploadDocuments.html"
        )
    );
});

// Reminders
app.get("/Reminders.html", requireAuth, (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "Reminders.html")
    );
});

// My Products - original route and Mahnoor's route
app.get(["/My products.html", "/my-products"], requireAuth, (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "My products.html")
    );
});

// Search and Filter - original route and Mahnoor's route
app.get(
    ["/search and filter.html", "/search-filter"],
    requireAuth,
    (req, res) => {
        res.sendFile(
            path.join(
                __dirname,
                "Public",
                "pages",
                "html",
                "search and filter.html"
            )
        );
    }
);

// Logout confirmation page
app.get("/logout", requireAuth, (req, res) => {
    res.sendFile(
        path.join(__dirname, "Public", "pages", "html", "logout.html")
    );
});

// ================================================
// CONNECT TO MONGODB AND START SERVER
// ================================================

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas connected successfully!");

        // Start server after successful database connection
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
