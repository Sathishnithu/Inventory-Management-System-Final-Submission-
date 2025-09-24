// src/pages/api/suppliers/[id].js
import dbConnect from "@/lib/mongodb";
import Supplier from "@/lib/models/Supplier";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "PUT") {
    try {
      const supplier = await Supplier.findByIdAndUpdate(id, req.body, { new: true });
      return res.status(200).json(supplier);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  if (req.method === "DELETE") {
    try {
      await Supplier.findByIdAndDelete(id);
      return res.status(204).end();
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.status(405).json({ error: "Method not allowed" });
}
