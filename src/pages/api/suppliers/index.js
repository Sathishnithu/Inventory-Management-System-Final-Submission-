import dbConnect from "../../../lib/mongodb";
import Supplier from "../../../models/Supplier";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const suppliers = await Supplier.find({});
    return res.status(200).json(suppliers);
  } else if (req.method === "POST") {
    const supplier = await Supplier.create(req.body);
    return res.status(201).json(supplier);
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
