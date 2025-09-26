import dbConnect from "../../../lib/mongodb";
import StockTransaction from "../../../models/StockTransaction";
import Product from "../../../models/Product";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const transactions = await StockTransaction.find({}).populate("productId");
    return res.status(200).json(transactions);
  } else if (req.method === "POST") {
    const { productId, quantity, type } = req.body;

    const transaction = await StockTransaction.create({ productId, quantity, type });
    const product = await Product.findById(productId);

    if (type === "IN") product.currentStock += quantity;
    else product.currentStock -= quantity;

    await product.save();
    return res.status(201).json(transaction);
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
