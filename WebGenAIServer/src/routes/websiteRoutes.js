import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Website from "../models/Website.js";
import Page from "../models/Page.js";
import Template from "../models/Template.js";

const router = express.Router();

const canAccessWebsite = (website, user) => {
  if (!website) return false;
  if (user.role === "admin") return true;
  return String(website.userId) === String(user._id);
};

router.get("/", protect, async (req, res, next) => {
  try {
    const { search = "", status = "", page = 1, limit = 10 } = req.query;
    const pg = Math.max(parseInt(page, 10) || 1, 1);
    const lim = Math.max(parseInt(limit, 10) || 10, 1);

    const filter = { userId: req.user._id };

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const total = await Website.countDocuments(filter);
    const websites = await Website.find(filter)
      .sort({ updatedAt: -1 })
      .skip((pg - 1) * lim)
      .limit(lim)
      .populate({ path: "pages", options: { sort: { createdAt: 1 } } });

    return res.json({
      success: true,
      total,
      pages: Math.max(Math.ceil(total / lim), 1),
      data: websites,
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/:id", protect, async (req, res, next) => {
  try {
    const website = await Website.findById(req.params.id).populate({
      path: "pages",
      options: { sort: { createdAt: 1 } },
    });

    if (!canAccessWebsite(website, req.user)) {
      return res.status(404).json({ success: false, message: "Website not found" });
    }

    return res.json({ success: true, data: website });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", protect, async (req, res, next) => {
  try {
    const website = await Website.findById(req.params.id);
    if (!canAccessWebsite(website, req.user)) {
      return res.status(404).json({ success: false, message: "Website not found" });
    }

    const allowedFields = ["name", "description", "settings", "status", "thumbnail"];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        website[field] = req.body[field];
      }
    }

    await website.save();

    const populated = await Website.findById(website._id).populate({
      path: "pages",
      options: { sort: { createdAt: 1 } },
    });

    return res.json({ success: true, data: populated });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const website = await Website.findById(req.params.id);
    if (!canAccessWebsite(website, req.user)) {
      return res.status(404).json({ success: false, message: "Website not found" });
    }

    await Page.deleteMany({ websiteId: website._id });
    await website.deleteOne();

    return res.json({ success: true, message: "Website deleted" });
  } catch (error) {
    return next(error);
  }
});

router.post("/from-template", protect, async (req, res, next) => {
  try {
    const { templateId, name } = req.body;

    if (!templateId) {
      return res.status(400).json({ success: false, message: "templateId is required" });
    }

    const template = await Template.findById(templateId);
    if (!template) {
      return res.status(404).json({ success: false, message: "Template not found" });
    }

    const website = await Website.create({
      userId: req.user._id,
      name: name || `My ${template.name}`,
      description: template.description,
      status: "draft",
      settings: { templateCategory: template.category },
      thumbnail: template.thumbnail,
      pages: [],
    });

    const pages = [];
    for (const tplPage of template.pages) {
      const page = await Page.create({
        websiteId: website._id,
        userId: req.user._id,
        name: tplPage.name,
        slug: tplPage.slug,
        isHome: !!tplPage.isHome,
        layout: tplPage.layout || [],
      });
      pages.push(page._id);
    }

    website.pages = pages;
    await website.save();

    const populated = await Website.findById(website._id).populate({
      path: "pages",
      options: { sort: { createdAt: 1 } },
    });

    return res.status(201).json({ success: true, data: populated });
  } catch (error) {
    return next(error);
  }
});

export default router;
