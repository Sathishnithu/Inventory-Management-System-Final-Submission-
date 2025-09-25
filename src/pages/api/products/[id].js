import connectToDatabase from "../../../lib/mongodb";
import Product from "../../../models/Product";
import StockTransaction from "../../../lib/models/StockTransaction";

export default async function handler(req, res) {
  await connectToDatabase();
  const { id } = req.query;

  if (req.method === "PUT") {
    try {
      // Find old product before update
      const oldProduct = await Product.findById(id);

      // Update product
      const updated = await Product.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      // ✅ Log stock change only if stock value changed
      if (req.body.stock !== undefined && oldProduct.stock !== req.body.stock) {
        const difference = req.body.stock - oldProduct.stock;
        await StockTransaction.create({
          product: updated._id,
          type: difference > 0 ? "ADD" : "REMOVE",
          quantity: Math.abs(difference),
        });
      }

      res.status(200).json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update product" });
    }
  } 
  
  else if (req.method === "DELETE") {
    try {
      const deleted = await Product.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }

      // ✅ Log product deletion (optional)
      await StockTransaction.create({
        product: deleted._id,
        type: "REMOVE",
        quantity: deleted.stock || 0,
      });

      res.status(200).json({ message: "Product deleted" });
    } catch (error) {
      res.status(400).json({ error: "Failed to delete product" });
    }
  } 
  
  else {
    res.setHeader("Allow", ["PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
