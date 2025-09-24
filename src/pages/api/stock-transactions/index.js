import dbConnect from "../../../lib/mongodb";
import StockTransaction from "../../../lib/models/StockTransaction";
import Product from "../../../lib/models/Product";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "POST") {
    try {
      const { productId, type, quantity, reason, performedBy } = req.body;

      if (!productId || !type || !quantity || !reason) {
        throw new Error("Missing required fields");
      }

      const transaction = await StockTransaction.create({
        productId,
        type,
        quantity,
        reason,
        performedBy,
      });

      const product = await Product.findById(productId);
      if (!product) throw new Error("Product not found");

      if (type === "IN") product.currentStock += quantity;
      if (type === "OUT") product.currentStock -= quantity;
      await product.save();

      res.status(201).json(transaction);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  } else if (req.method === "GET") {
    try {
      const transactions = await StockTransaction.find({}).sort({ createdAt: -1 });

      const transactionsWithProductName = await Promise.all(
        transactions.map(async (t) => {
          const product = await Product.findById(t.productId);
          return {
            ...t._doc,
            productName: product ? product.name : "Unknown",
            createdAt: t.createdAt.toLocaleString(),
          };
        })
      );

      res.status(200).json(transactionsWithProductName);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
