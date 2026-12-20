
import nodemailer from "nodemailer";

export async function sendPasswordResetEmail(email, resetLink) {

    if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
        throw new Error("Email credentials are missing from .env");
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD
        }
    });

    await transporter.sendMail({
        from: `"AI Warranty Manager" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Reset Your AI Warranty Manager Password",

        text: `You requested a password reset.

Visit this link to reset your password:
${resetLink}

This link expires in 15 minutes.`,

        html: `
            <h2>Password Reset Request</h2>
            <p>You requested to reset your password.</p>
            <p>
                <a href="${resetLink}">
                    Click here to reset your password
                </a>
            </p>
            <p>This link expires in 15 minutes.</p>
        `
    });

    console.log("Password reset email sent to:", email);
}
