import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Media from "../models/Media.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const media = await Media.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json({ success: true, data: media });
  } catch (error) {
    return next(error);
  }
});

router.post("/upload", protect, async (req, res, next) => {
  try {
    const { name, url, type, size, format } = req.body;

    if (!name || !url) {
      return res.status(400).json({ success: false, message: "name and url are required" });
    }

    const media = await Media.create({
      userId: req.user._id,
      name,
      url,
      type: type || "image",
      size: size || 0,
      format: format || "url",
    });

    return res.status(201).json({ success: true, data: media });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media || String(media.userId) !== String(req.user._id)) {
      return res.status(404).json({ success: false, message: "Media not found" });
    }

    await media.deleteOne();
    return res.json({ success: true, message: "Media deleted" });
  } catch (error) {
    return next(error);
  }
});

export default router;
