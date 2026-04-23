import mongoose from "mongoose";

const templatePageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    isHome: { type: Boolean, default: false },
    layout: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { _id: false },
);

const templateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, default: "General" },
    thumbnail: { type: String, default: "" },
    pages: { type: [templatePageSchema], default: [] },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Template = mongoose.model("Template", templateSchema);
export default Template;
