import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String },
    supplier: { type: String },
  },
  { timestamps: true }
);

// Avoid recompiling model in dev
export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
