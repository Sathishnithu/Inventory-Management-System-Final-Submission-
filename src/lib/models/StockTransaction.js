import mongoose from "mongoose";

const StockTransactionSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  type: { type: String, enum: ["IN", "OUT", "ADJUSTMENT"], required: true },
  quantity: { type: Number, required: true },
  reason: { type: String, required: true },
  performedBy: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.StockTransaction || mongoose.model("StockTransaction", StockTransactionSchema);
