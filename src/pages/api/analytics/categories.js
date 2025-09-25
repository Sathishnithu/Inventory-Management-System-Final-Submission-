// src/pages/api/analytics/categories.js
import dbConnect from "../../../lib/mongodb";
import Product from "../../../lib/models/Product";

export default async function handler(req, res) {
  await dbConnect();

  try {
    const categories = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          productCount: { $sum: 1 },
          totalStock: { $sum: "$currentStock" },
          totalValue: { $sum: { $multiply: ["$price", "$currentStock"] } },
        },
      },
      { $sort: { totalStock: -1 } },
    ]);

    res.status(200).json({ categories });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
