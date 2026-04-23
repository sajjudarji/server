import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Page from "../models/Page.js";
import Website from "../models/Website.js";

const router = express.Router();

const canAccessPage = (page, user) => {
  if (!page) return false;
  if (user.role === "admin") return true;
  return String(page.userId) === String(user._id);
};

router.post("/", protect, async (req, res, next) => {
  try {
    const { websiteId, name, slug, layout } = req.body;

    if (!websiteId || !name || !slug) {
      return res.status(400).json({ success: false, message: "websiteId, name and slug are required" });
    }

    const website = await Website.findById(websiteId);
    if (!website || String(website.userId) !== String(req.user._id)) {
      return res.status(404).json({ success: false, message: "Website not found" });
    }

    const page = await Page.create({
      websiteId,
      userId: req.user._id,
      name,
      slug,
      layout: layout || [],
      isHome: false,
    });

    website.pages.push(page._id);
    await website.save();

    return res.status(201).json({ success: true, data: page });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", protect, async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!canAccessPage(page, req.user)) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    const allowedFields = ["name", "slug", "layout"];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        page[field] = req.body[field];
      }
    }

    await page.save();
    return res.json({ success: true, data: page });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!canAccessPage(page, req.user)) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    if (page.isHome) {
      return res.status(400).json({ success: false, message: "Home page cannot be deleted" });
    }

    await Website.updateOne({ _id: page.websiteId }, { $pull: { pages: page._id } });
    await page.deleteOne();

    return res.json({ success: true, message: "Page deleted" });
  } catch (error) {
    return next(error);
  }
});

export default router;
