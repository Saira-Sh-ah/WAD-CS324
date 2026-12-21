
import express from "express";
import Product from "../models/Product.js";
import Document from "../models/Document.js";

// Gemini AI imports
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const router = express.Router();


// ====================================================
// HELPER FUNCTION: CALCULATE WARRANTY INFORMATION
// ====================================================

function calculateWarrantyData(products) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thirtyDaysLater = new Date(today);
    thirtyDaysLater.setDate(today.getDate() + 30);

    let activeWarranties = 0;
    let expiringSoon = 0;
    let expiredWarranties = 0;

    // Only products with an expiry date are included.
    const warranties = products
        .filter(function (product) {
            return product.warrantyExpirationDate;
        })
        .map(function (product) {

            const expiryDate = new Date(
                product.warrantyExpirationDate
            );

            expiryDate.setHours(0, 0, 0, 0);

            let status;

            if (expiryDate < today) {

                status = "Expired";
                expiredWarranties++;

            } else if (expiryDate <= thirtyDaysLater) {

                status = "Expiring Soon";
                expiringSoon++;

            } else {

                status = "Active";
                activeWarranties++;

            }

            return {
                id: product._id,
                product: product.productName,
                purchaseDate: product.purchaseDate,
                expiryDate: product.warrantyExpirationDate,
                status: status
            };

        });

    return {
        warranties,
        summary: {
            totalProducts: products.length,
            activeWarranties,
            expiringSoon,
            expiredWarranties
        }
    };

}


// ====================================================
// GET DASHBOARD DATA
// GET /dashboard
// ====================================================

router.get("/", async function (req, res) {

    try {

        // Retrieve all saved products.
        const products = await Product.find({ user: req.session.userId })
            .sort({ createdAt: -1 });

        // Retrieve recently uploaded documents.
        // Exclude fileData because it contains the actual file.
        const documents = await Document.find({ user: req.session.userId })
            .select("-fileData")
            .populate("product", "productName")
            .sort({ uploadDate: -1 })
            .limit(10);

        // Calculate warranty information.
        const dashboardData = calculateWarrantyData(products);

        return res.status(200).json({

            success: true,

            summary: dashboardData.summary,

            documents: documents,

            warranties: dashboardData.warranties

        });

    } catch (error) {

        console.error("Dashboard error:", error);

        return res.status(500).json({

            success: false,
            message: "Unable to load dashboard data."

        });

    }

});


// ====================================================
// AI WARRANTY INSIGHTS
// POST /dashboard/ai-insights
// ====================================================

router.post("/ai-insights", async function (req, res) {

    try {

        // Get actual product information from MongoDB.
        const products = await Product.find({ user: req.session.userId })
            .sort({ createdAt: -1 });

        // Calculate warranty statuses.
        const dashboardData = calculateWarrantyData(products);

        // Check whether there is any warranty information.
        if (dashboardData.warranties.length === 0) {

            return res.status(200).json({

                success: true,

                insights: "There are no products with warranty expiry dates. Upload product documents containing warranty information to receive AI insights."

            });

        }

        // Prepare only the necessary product information for Gemini.
        const warrantyInformation = dashboardData.warranties.map(
            function (warranty) {

                return {
                    product: warranty.product,
                    expiryDate: new Date(
                        warranty.expiryDate
                    ).toLocaleDateString("en-GB"),
                    status: warranty.status
                };

            }
        );

        // Create the prompt for Gemini.
        const prompt = `
You are an AI Warranty Assistant for an AI Warranty and Purchase Manager.

Analyze the following actual warranty information from the user's database.

Current warranty summary:
Total Products: ${dashboardData.summary.totalProducts}
Active Warranties: ${dashboardData.summary.activeWarranties}
Expiring Soon: ${dashboardData.summary.expiringSoon}
Expired Warranties: ${dashboardData.summary.expiredWarranties}

Product warranty details:
${JSON.stringify(warrantyInformation, null, 2)}

Instructions:
1. Give a short and clear overview of the warranty situation.
2. Identify products whose warranties are expiring soon.
3. Identify products with expired warranties.
4. Give practical recommendations to the user.
5. Prioritize urgent warranty issues.
6. Do not invent product names, dates, or warranty information.
7. If there are no urgent issues, clearly mention that.
8. Use simple English.
9. Format the response with clear headings and bullet points.
`;

        // Send the prompt to Gemini and generate insights.
        const result = await generateText({

            model: google("gemini-3.5-flash-lite"),

            prompt: prompt

        });

        // Send AI-generated insights to the frontend.
        return res.status(200).json({

            success: true,

            insights: result.text

        });

    } catch (error) {

        console.error("Dashboard AI error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to generate AI warranty insights."

        });

    }

});


export default router;
