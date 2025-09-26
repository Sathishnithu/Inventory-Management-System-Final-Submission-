import dbConnect from "../../../lib/mongodb";
import Supplier from "../../../models/Supplier";

export default async function handler(req, res) {
  const { id } = req.query;
  await dbConnect();

  if (req.method === "PUT") {
    const updated = await Supplier.findByIdAndUpdate(id, req.body, { new: true });
    return res.status(200).json(updated);
  } else if (req.method === "DELETE") {
    await Supplier.findByIdAndDelete(id);
    return res.status(204).end();
  } else {
    res.setHeader("Allow", ["PUT", "DELETE"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
