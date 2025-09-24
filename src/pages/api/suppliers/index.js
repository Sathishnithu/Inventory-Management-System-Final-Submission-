// src/pages/api/suppliers/index.js
import dbConnect from "@/lib/mongodb";
import Supplier from "@/lib/models/Supplier";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const suppliers = await Supplier.find({});
    return res.status(200).json(suppliers);
  }

  if (req.method === "POST") {
    try {
      const supplier = await Supplier.create(req.body);
      return res.status(201).json(supplier);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.status(405).json({ error: "Method not allowed" });
}
