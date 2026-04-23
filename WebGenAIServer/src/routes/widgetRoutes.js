import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import widgets from "../data/widgets.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  return res.json({ success: true, data: widgets });
});

export default router;
