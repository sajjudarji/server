import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { generateLayoutFromPrompt } from "../utils/layoutFactory.js";
import Website from "../models/Website.js";
import Page from "../models/Page.js";

const router = express.Router();

router.post("/chat", protect, async (req, res) => {
  const { prompt = "" } = req.body;
  const lower = prompt.toLowerCase();
  const generateSignals = ["build", "generate", "create", "make", "landing", "website", "page"];
  const shouldGenerate = generateSignals.some((token) => lower.includes(token));

  const text = shouldGenerate
    ? "I can generate this now. I will create a site blueprint and initial page layout."
    : "Share more business details and style preferences, and I can generate the site when you are ready.";

  return res.json({
    success: true,
    data: {
      shouldGenerate,
      text,
    },
  });
});

router.post("/generate-layout", protect, async (req, res) => {
  const { prompt = "", colorPreference } = req.body;
  const layout = generateLayoutFromPrompt(prompt, { color: colorPreference });
  return res.json({ success: true, data: { layout } });
});

router.post("/generate", protect, async (req, res, next) => {
  try {
    const {
      businessName = "My AI Website",
      businessType = "Business",
      description = "",
      colorPreference = "#4f46e5",
      layoutStyle = "modern",
    } = req.body;

    const website = await Website.create({
      userId: req.user._id,
      name: businessName,
      description: description || `${businessType} website generated with AI`,
      status: "draft",
      settings: {
        theme: {
          primary: colorPreference,
          style: layoutStyle,
        },
      },
      pages: [],
    });

    const layout = generateLayoutFromPrompt(`${businessType} ${description}`, {
      color: colorPreference,
    });

    const homePage = await Page.create({
      websiteId: website._id,
      userId: req.user._id,
      name: "Home",
      slug: "home",
      isHome: true,
      layout,
    });

    website.pages = [homePage._id];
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
