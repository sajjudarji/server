import mongoose from "mongoose";

const websiteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft", index: true },
    settings: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        seo: {
          title: "",
          description: "",
        },
      },
    },
    thumbnail: { type: String, default: "" },
    pages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Page" }],
  },
  { timestamps: true },
);

websiteSchema.index({ userId: 1, name: 1 });

const Website = mongoose.model("Website", websiteSchema);
export default Website;
