// src/pages/api/analytics/inventory.js
import dbConnect from "../../../lib/mongodb";
import Product from "../../../lib/models/Product";
import Supplier from "../../../lib/models/Supplier";

export default async function handler(req, res) {
  await dbConnect();

  try {
    const totalProducts = await Product.countDocuments();
    const lowStock = await Product.countDocuments({ currentStock: { $lt: 10 } });
    const totalSuppliers = await Supplier.countDocuments();

    // total inventory value = sum(price * currentStock)
    const agg = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ["$price", "$currentStock"] } },
        },
      },
    ]);

    const totalInventoryValue = agg.length ? agg[0].totalValue : 0;

    // category distribution (counts and value)
    const categories = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          stockQty: { $sum: "$currentStock" },
          stockValue: { $sum: { $multiply: ["$price", "$currentStock"] } },
        },
      },
      { $sort: { stockQty: -1 } },
    ]);

    res.status(200).json({
      totalProducts,
      lowStock,
      totalSuppliers,
      totalInventoryValue,
      categories,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
