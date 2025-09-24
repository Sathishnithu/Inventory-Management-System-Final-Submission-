import dbConnect from "../../../lib/mongodb";
import Product from "../../../lib/models/Product";
import Supplier from "../../../lib/models/Supplier";

export default async function handler(req, res) {
  await dbConnect();

  try {
    const totalProducts = await Product.countDocuments();
    const lowStock = await Product.countDocuments({ currentStock: { $lt: 10 } });
    const totalSuppliers = await Supplier.countDocuments();

    res.status(200).json({ totalProducts, lowStock, totalSuppliers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
