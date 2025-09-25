import dbConnect from "@/lib/mongodb";
import StockTransaction from "@/lib/models/StockTransaction";
import Product from "@/lib/models/Product";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const txns = await StockTransaction.find().populate("productId");
      res.status(200).json(txns);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  }

  else if (req.method === "POST") {
    try {
      const { productId, type, quantity, notes } = req.body;

      // Create transaction
      const txn = await StockTransaction.create({ productId, type, quantity, notes });

      // Update product stock
      const product = await Product.findById(productId);
      if (!product) throw new Error("Product not found");

      if (type === "IN") {
        product.currentStock += quantity;
      } else if (type === "OUT") {
        product.currentStock -= quantity;
        if (product.currentStock < 0) product.currentStock = 0;
      }

      await product.save();

      res.status(201).json(txn);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
