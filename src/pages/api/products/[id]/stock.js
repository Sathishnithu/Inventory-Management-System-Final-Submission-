import dbConnect from "../../../../lib/mongodb";
import Product from "../../../../models/Product";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "POST") {
    try {
      const { quantity } = req.body;
      if (quantity === undefined) {
        return res.status(400).json({ error: "Quantity is required" });
      }

      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ error: "Product not found" });

      product.currentStock = quantity; // update stock
      await product.save();

      res.status(200).json({ message: "Stock updated", product });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
