import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    websiteId: { type: mongoose.Schema.Types.ObjectId, ref: "Website", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    isHome: { type: Boolean, default: false },
    layout: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

const Page = mongoose.model("Page", pageSchema);
export default Page;
