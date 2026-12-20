// One-time helper: give every product/document that has NO owner to one user.
//
//   Preview only:   node scripts/claim-existing-data.js you@example.com
//   Really do it:   node scripts/claim-existing-data.js you@example.com --apply
//
// Needed only because products saved BEFORE the per-user change have no owner,
// so nobody can see them. Safe to run more than once (it only touches ownerless items).

import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";

import User from "../models/User.js";
import Product from "../models/Product.js";
import Document from "../models/Document.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const email = (process.argv[2] || "").toLowerCase().trim();
const apply = process.argv.includes("--apply");

if (!email) {
    console.log("Usage: node scripts/claim-existing-data.js <user-email> [--apply]");
    process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);

const user = await User.findOne({ email });
if (!user) {
    console.log("No user found with email:", email);
    await mongoose.disconnect();
    process.exit(1);
}

const noOwner = { $or: [{ user: null }, { user: { $exists: false } }] };
const products = await Product.countDocuments(noOwner);
const documents = await Document.countDocuments(noOwner);

console.log(`User: ${user.name} <${user.email}>`);
console.log(`Products without an owner: ${products}`);
console.log(`Documents without an owner: ${documents}`);

if (!apply) {
    console.log("\nPreview only. Add --apply to assign them to this user.");
} else {
    await Product.updateMany(noOwner, { $set: { user: user._id } });
    await Document.updateMany(noOwner, { $set: { user: user._id } });
    console.log("\nDone. They now belong to", user.email);
}

await mongoose.disconnect();
