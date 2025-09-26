import mongoose from "mongoose";

const StockTransactionSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true },
  type: { type: String, enum: ["IN", "OUT"], required: true },
  date: { type: Date, default: Date.now }
});

export default mongoose.models.StockTransaction || mongoose.model("StockTransaction", StockTransactionSchema);
