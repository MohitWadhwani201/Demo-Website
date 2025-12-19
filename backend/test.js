import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "./models/admin.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const hashedPassword = await bcrypt.hash("admin@123", 10);

await Admin.create({
	email: "admin@testing.com",
	password: hashedPassword, // ✅ STORE HASH
});

console.log("Admin created");
process.exit();
