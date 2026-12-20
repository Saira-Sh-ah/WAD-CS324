// By Mahnoor
// ====================================================
// PRODUCT ROUTES  (My Products + Search & Filter pages)
// ====================================================
//
// GET    /api/products        -> all saved products (with warranty status)
// PUT    /api/products/:id    -> edit a product
// DELETE /api/products/:id    -> delete a product and its uploaded document
//
// Products are CREATED by the upload flow (routes/uploadRoutes.js),
// so there is no POST route here.

import express from "express";
import mongoose from "mongoose";

import Product from "../models/Product.js";
import Document from "../models/Document.js";

const router = express.Router();

// Only these fields may be changed from the browser.
const EDITABLE_TEXT_FIELDS = [
    "brandModel",
    "sellerName",
    "productId",
    "warrantyPeriod"
];

const CATEGORIES = [
    "Laptops",
    "Mobile phones",
    "Headphone",
    "Printers",
    "Other"
];

// ----------------------------------------------------
// HELPERS
// ----------------------------------------------------

// Same rule as the Dashboard: "Expiring Soon" = within 30 days.
function getWarrantyStatus(expirationDate) {

    if (!expirationDate) {
        return "No Warranty Date";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thirtyDaysLater = new Date(today);
    thirtyDaysLater.setDate(today.getDate() + 30);

    const expiry = new Date(expirationDate);
    expiry.setHours(0, 0, 0, 0);

    if (expiry < today) {
        return "Expired";
    }

    if (expiry <= thirtyDaysLater) {
        return "Expiring Soon";
    }

    return "Active";
}

// Dates are sent to the browser as plain "YYYY-MM-DD" text.
function toDateText(date) {
    return date ? new Date(date).toISOString().slice(0, 10) : null;
}

// Shape of a product as the frontend receives it.
function formatProduct(product) {

    return {
        _id: product._id,
        productName: product.productName,
        category: product.category || "Other",
        brandModel: product.brandModel || "",
        sellerName: product.sellerName || "",
        productId: product.productId || "",
        price: product.price,
        warrantyPeriod: product.warrantyPeriod || "",
        purchaseDate: toDateText(product.purchaseDate),
        warrantyExpirationDate: toDateText(product.warrantyExpirationDate),
        status: getWarrantyStatus(product.warrantyExpirationDate),
        documentId: product.document ? String(product.document) : null
    };
}

// Accepts "" / null / undefined (-> null) or a real date.
function readOptionalDate(value) {

    if (value === "" || value === null || value === undefined) {
        return { value: null };
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return { error: true };
    }

    return { value: date };
}

// ----------------------------------------------------
// GET ALL PRODUCTS
// ----------------------------------------------------

router.get("/", async function (req, res) {

    try {

        const products = await Product.find({ user: req.session.userId }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            products: products.map(formatProduct)
        });

    } catch (error) {

        console.error("Load products error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load products."
        });
    }
});

// ----------------------------------------------------
// EDIT A PRODUCT
// ----------------------------------------------------

router.put("/:id", async function (req, res) {

    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID."
            });
        }

        const body = req.body || {};
        const update = {};

        // Product name (required)
        if (typeof body.productName !== "string" || !body.productName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Product name is required."
            });
        }
        update.productName = body.productName.trim();

        // Category (unknown values become "Other")
        update.category = CATEGORIES.includes(body.category)
            ? body.category
            : "Other";

        // Plain text fields
        EDITABLE_TEXT_FIELDS.forEach(function (field) {
            update[field] =
                typeof body[field] === "string" ? body[field].trim() : "";
        });

        // Price (optional, cannot be negative)
        if (body.price === "" || body.price === null || body.price === undefined) {
            update.price = null;
        } else {
            const price = Number(body.price);

            if (!Number.isFinite(price) || price < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter a valid price."
                });
            }
            update.price = price;
        }

        // Dates (optional)
        const purchase = readOptionalDate(body.purchaseDate);
        const expiry = readOptionalDate(body.warrantyExpirationDate);

        if (purchase.error || expiry.error) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid dates."
            });
        }

        if (purchase.value && expiry.value && expiry.value < purchase.value) {
            return res.status(400).json({
                success: false,
                message: "Warranty expiry cannot be before the purchase date."
            });
        }

        update.purchaseDate = purchase.value;
        update.warrantyExpirationDate = expiry.value;

        const product = await Product.findOneAndUpdate(
            { _id: req.params.id, user: req.session.userId },
            update,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            product: formatProduct(product)
        });

    } catch (error) {

        console.error("Update product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update product."
        });
    }
});

// ----------------------------------------------------
// DELETE A PRODUCT (and its uploaded document)
// ----------------------------------------------------

router.delete("/:id", async function (req, res) {

    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID."
            });
        }

        const product = await Product.findOneAndDelete({
            _id: req.params.id,
            user: req.session.userId
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        // The uploaded receipt belongs to this product, so remove it too.
        if (product.document) {
            await Document.findByIdAndDelete(product.document);
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully."
        });

    } catch (error) {

        console.error("Delete product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete product."
        });
    }
});

export default router;
