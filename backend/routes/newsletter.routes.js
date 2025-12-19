import express from "express";
import {
	subscribeEmail,
	getSubscribers,
} from "../controllers/newsletter.controller.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Subscribe from landing page
router.post("/", subscribeEmail);

// View all subscribers (Admin Panel)
router.get("/", adminAuth,getSubscribers);

export default router;
