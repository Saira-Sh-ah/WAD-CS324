
import express from "express";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import User from "../models/User.js";
import { sendPasswordResetEmail } from "../utils/email.js";

const router = express.Router();


// =====================================================
// SIGNUP
// =====================================================

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        const cleanEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: cleanEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            name: name.trim(),
            email: cleanEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Account created successfully!",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("Signup error:", error);

        return res.status(500).json({
            message: "Something went wrong during registration."
        });
    }
});


// =====================================================
// LOGIN
// =====================================================

router.post("/login", async (req, res) => {
    try {
        const { email, password, rememberMe } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter your email and password."
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Regenerate session to prevent session fixation.
        req.session.regenerate((error) => {

            if (error) {
                console.error("Session regeneration error:", error);

                return res.status(500).json({
                    message: "Unable to create login session."
                });
            }

            req.session.userId = user._id.toString();

            // Remember Me = 30 days.
            // Unchecked = browser-session cookie.
            if (rememberMe === true) {
                // Remember Me: keep login for 30 days
                req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000;
            } else {
                // Remember Me unchecked: browser-session cookie
                req.session.cookie.expires = false;
            }

            req.session.save((saveError) => {

                if (saveError) {
                    console.error("Session save error:", saveError);

                    return res.status(500).json({
                        message: "Unable to save login session."
                    });
                }

                return res.status(200).json({
                    message: "Login successful!",
                    user: {
                        id: user._id,
                        name: user.name,
                        email: user.email
                    }
                });

            });
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login."
        });
    }
});


// =====================================================
// FORGOT PASSWORD
// =====================================================

router.post("/forgot-password", async (req, res) => {
    try {

        const email = req.body.email?.toLowerCase().trim();

        if (!email) {
            return res.status(400).json({
                message: "Please enter your email address."
            });
        }

        const user = await User.findOne({
            email
        });

        // Avoid revealing whether an account exists.
        const genericMessage =
            "If an account exists with this email, a reset link will be sent.";

        if (!user) {
            return res.status(200).json({
                message: genericMessage
            });
        }

        // Generate a secure random token.
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Store only the hashed token in MongoDB.
        user.passwordResetToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // Token expires after 15 minutes.
        user.passwordResetExpires =
            new Date(Date.now() + 15 * 60 * 1000);

        await user.save();

        const resetLink =
            `${process.env.APP_BASE_URL}/reset-password/${resetToken}`;

        // Send email.
        try {

            console.log("\n================================");
            console.log("PASSWORD RESET EMAIL ATTEMPT");
            console.log("================================");

            console.log(
                "Sender configured:",
                Boolean(process.env.EMAIL_USER)
            );

            console.log(
                "App password configured:",
                Boolean(process.env.EMAIL_APP_PASSWORD)
            );

            console.log("Sending email to registered user...");

            await sendPasswordResetEmail(user.email, resetLink);

            console.log("Password reset email sent successfully!");
            console.log("================================\n");

        } catch (emailError) {

            console.error("\n================================");
            console.error("EMAIL ERROR DETAILS");
            console.error("================================");

            console.error("Message:", emailError.message);
            console.error("Code:", emailError.code);
            console.error("Command:", emailError.command);
            console.error("Response:", emailError.response);

            console.error("================================\n");

            // Clear the token if email delivery fails.
            user.passwordResetToken = null;
            user.passwordResetExpires = null;

            await user.save();

            return res.status(500).json({
                message: "Unable to send the reset email. Please check the server terminal."
            });
        }

        return res.status(200).json({
            message: genericMessage
        });

    } catch (error) {

        console.error("Forgot password error:", error);

        return res.status(500).json({
            message: "Something went wrong. Please try again."
        });
    }
});


// =====================================================
// RESET PASSWORD
// =====================================================

router.post("/reset-password/:token", async (req, res) => {
    try {

        const { password, confirmPassword } = req.body;

        if (!password || !confirmPassword) {
            return res.status(400).json({
                message: "Please fill in both password fields."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match."
            });
        }

        // Hash the token received through the reset link.
        const hashedToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        // Find user with a valid, unexpired token.
        const user = await User.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpires: {
                $gt: new Date()
            }
        });

        if (!user) {
            return res.status(400).json({
                message: "This reset link is invalid or has expired."
            });
        }

        // Update password.
        user.password = await bcrypt.hash(password, 12);

        // Make reset link unusable after successful reset.
        user.passwordResetToken = null;
        user.passwordResetExpires = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully. Please log in."
        });

    } catch (error) {

        console.error("Reset password error:", error);

        return res.status(500).json({
            message: "Unable to reset your password."
        });
    }
});


// =====================================================
// LOGOUT
// =====================================================

router.post("/logout", (req, res) => {

    req.session.destroy((error) => {

        if (error) {
            console.error("Logout error:", error);

            return res.status(500).json({
                message: "Could not log out."
            });
        }

        res.clearCookie("connect.sid");

        return res.status(200).json({
            message: "Logged out successfully."
        });
    });
});


// =====================================================
// CHECK LOGIN STATUS
// =====================================================

router.get("/me", async (req, res) => {
    try {

        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not logged in."
            });
        }

        const user = await User.findById(req.session.userId)
            .select("-password -passwordResetToken -passwordResetExpires");

        if (!user) {
            return res.status(401).json({
                message: "User not found."
            });
        }

        return res.status(200).json({
            user
        });

    } catch (error) {

        console.error("Login status error:", error);

        return res.status(500).json({
            message: "Unable to check login status."
        });
    }
});


export default router;
