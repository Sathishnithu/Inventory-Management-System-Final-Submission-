import dbConnect from "../../../lib/mongodb";
import Order from "../../../models/Order";
import Product from "../../../models/Product";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const orders = await Order.find().populate("productId");
      const data = orders.map(o => ({
        ...o._doc,
        productName: o.productId.name,
      }));
      res.status(200).json(data);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  } else if (req.method === "POST") {
    try {
      const { productId, quantity, totalPrice } = req.body;
      const order = await Order.create({ productId, quantity, totalPrice, date: new Date() });

      // Update currentStock
      const product = await Product.findById(productId);
      if (product) {
        product.currentStock -= quantity;
        await product.save();
      }

      res.status(201).json(order);
    } catch (err) {
      res.status(400).json({ error: "Failed to create order" });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
