import express from "express";
import upload from "../middleware/multer.js";
import {
  createClient,
  getClients,
} from "../controllers/client.controller.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/", adminAuth,upload.single("image"), createClient);
router.get("/", getClients);

export default router;
