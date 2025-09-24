import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  costPrice: { type: Number, required: true },
  currentStock: { type: Number, default: 0 },
  minimumStock: { type: Number, default: 10 },
  maximumStock: { type: Number, default: 1000 },
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
