import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Template from "../models/Template.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const templates = await Template.find({ isPublic: true }).sort({ createdAt: -1 });
    return res.json({ success: true, data: templates });
  } catch (error) {
    return next(error);
  }
});

export default router;
