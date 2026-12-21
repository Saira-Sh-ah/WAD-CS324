
import mongoose from "mongoose";

// ====================================================
// PRODUCT SCHEMA
// ====================================================

// A Product represents an item purchased by the user.
// Its information can come from an AI-extracted receipt
// or can be entered manually by the user.

const productSchema = new mongoose.Schema({

    // Name of the purchased product.
    productName: {
        type: String,
        required: true,
        trim: true
    },

    // Category chosen by the user (used by My Products and Search & Filter).
    // Not extracted by the AI, so it defaults to "Other".
    category: {
        type: String,
        default: "Other",
        trim: true
    },

    // Purchase price.
    price: {
        type: Number,
        default: null,
        min: 0
    },

    // Product brand or model.
    brandModel: {
        type: String,
        default: ""
    },

    // Name of the seller or shop.
    sellerName: {
        type: String,
        default: ""
    },

    // Product ID, serial number, or reference number.
    productId: {
        type: String,
        default: ""
    },

    // Warranty duration, for example 2 years.
    warrantyPeriod: {
        type: String,
        default: ""
    },

    // Date on which the product was purchased.
    purchaseDate: {
        type: Date,
        default: null
    },

    // Date on which the warranty expires.
    warrantyExpirationDate: {
        type: Date,
        default: null
    },

    // Reference to the uploaded document.
    // This connects the product with its receipt.
    document: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        default: null
    },

    // The user who owns this product. Every route filters by this field,
    // so each person only sees their own products.
    // (Not "required" so that older products without an owner still load.)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        index: true
    }

}, {
    // Automatically create createdAt and updatedAt.
    timestamps: true
});

// Create the Product model.
const Product = mongoose.model(
    "Product",
    productSchema
);

// Export the model.
export default Product;
