import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    url: { type: String, required: true },
    type: { type: String, default: "image" },
    size: { type: Number, default: 0 },
    format: { type: String, default: "url" },
  },
  { timestamps: true },
);

const Media = mongoose.model("Media", mediaSchema);
export default Media;
