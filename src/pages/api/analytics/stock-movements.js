// src/pages/api/analytics/stock-movements.js
import dbConnect from "../../../lib/mongodb";
import StockTransaction from "../../../lib/models/StockTransaction";

export default async function handler(req, res) {
  await dbConnect();

  try {
    // lookbackDays param optionally provided
    const lookbackDays = parseInt(req.query.days || "30", 10);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - lookbackDays + 1);
    startDate.setHours(0, 0, 0, 0);

    // Aggregate transactions by day and type
    const rows = await StockTransaction.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $project: {
          day: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "UTC" },
          },
          type: 1,
          quantity: 1,
        },
      },
      {
        $group: {
          _id: { day: "$day", type: "$type" },
          qty: { $sum: "$quantity" },
        },
      },
      { $sort: { "_id.day": 1 } },
    ]);

    // convert to map: { day: { IN: n, OUT: m, ADJUSTMENT: k } }
    const map = {};
    rows.forEach((r) => {
      const day = r._id.day;
      const type = r._id.type;
      if (!map[day]) map[day] = { day, IN: 0, OUT: 0, ADJUSTMENT: 0 };
      map[day][type] = r.qty;
    });

    // ensure every day in range present
    const data = [];
    for (let i = 0; i < lookbackDays; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (lookbackDays - 1 - i));
      const dayStr = d.toISOString().slice(0, 10);
      data.push(map[dayStr] || { day: dayStr, IN: 0, OUT: 0, ADJUSTMENT: 0 });
    }

    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
