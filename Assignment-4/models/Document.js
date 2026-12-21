
import mongoose from "mongoose";

// ====================================================
// DOCUMENT SCHEMA
// ====================================================

// A document represents an uploaded receipt,
// invoice, or warranty card.

const documentSchema = new mongoose.Schema({

    // Original name of the uploaded file.
    originalName: {
        type: String,
        required: true
    },

    // MIME type, for example image/png or application/pdf.
    fileType: {
        type: String,
        required: true
    },

    // File size in bytes.
    fileSize: {
        type: Number,
        required: true
    },

    // Actual uploaded file stored as binary data.
    fileData: {
        type: Buffer,
        required: true
    },

    // Reference to the related Product document.
    // This connects the uploaded document to its product.
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        default: null
    },

    // The user who uploaded this document (see Product.user).
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        index: true
    },

    // Automatically stores the upload date.
    uploadDate: {
        type: Date,
        default: Date.now
    }

});

// Create the Document model.
const Document = mongoose.model(
    "Document",
    documentSchema
);

// Export the model for use in routes.
export default Document;
