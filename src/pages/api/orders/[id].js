import dbConnect from "../../../lib/mongodb";
import Order from "../../../models/Order";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "DELETE") {
    try {
      await Order.findByIdAndDelete(id);
      res.status(200).json({ message: "Order deleted" });
    } catch (err) {
      res.status(500).json({ error: "Failed to delete order" });
    }
  } else {
    res.setHeader("Allow", ["DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
