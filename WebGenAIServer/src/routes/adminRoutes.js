import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import Website from "../models/Website.js";
import Page from "../models/Page.js";

const router = express.Router();

router.get("/stats", protect, adminOnly, async (req, res, next) => {
  try {
    const [totalUsers, totalWebsites, recentWebsites] = await Promise.all([
      User.countDocuments(),
      Website.countDocuments(),
      Website.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .populate({ path: "userId", select: "name email" }),
    ]);

    return res.json({
      success: true,
      data: {
        totalUsers,
        totalWebsites,
        recentWebsites,
      },
    });
  } catch (error) {
    return next(error);
  }
});

router.delete("/website/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const website = await Website.findById(req.params.id);
    if (!website) {
      return res.status(404).json({ success: false, message: "Website not found" });
    }

    await Page.deleteMany({ websiteId: website._id });
    await website.deleteOne();

    return res.json({ success: true, message: "Website deleted" });
  } catch (error) {
    return next(error);
  }
});

export default router;
