// src/pages/dashboard.js
import { useEffect, useState } from "react";
import { Row, Col, Card, Statistic, Table, message, Space } from "antd";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28CFE", "#FF4D4F"];

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalProducts: 0, lowStock: 0, totalSuppliers: 0, totalInventoryValue: 0
  });
  const [movements, setMovements] = useState([]); // array of {day, IN, OUT, ADJUSTMENT}
  const [categories, setCategories] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);

  async function fetchSummary() {
    try {
      const res = await fetch("/api/analytics/inventory");
      if (!res.ok) throw new Error("Failed to load summary");
      const data = await res.json();
      setSummary({
        totalProducts: data.totalProducts || 0,
        lowStock: data.lowStock || 0,
        totalSuppliers: data.totalSuppliers || 0,
        totalInventoryValue: data.totalInventoryValue || 0,
      });
      setCategories(data.categories || []);
    } catch (err) {
      message.error(err.message);
    }
  }

  async function fetchMovements() {
    try {
      const res = await fetch("/api/analytics/stock-movements?days=30");
      if (!res.ok) throw new Error("Failed to load movements");
      const json = await res.json();
      setMovements(json.data || []);
    } catch (err) {
      message.error(err.message);
    }
  }

  async function fetchCategories() {
    try {
      const res = await fetch("/api/analytics/categories");
      if (!res.ok) throw new Error("Failed to load categories");
      const json = await res.json();
      setCategories(json.categories || []);
    } catch (err) {
      message.error(err.message);
    }
  }

  // recent stock transactions: show last 10
  async function fetchRecentTransactions() {
    try {
      const res = await fetch("/api/stock-transactions");
      if (!res.ok) throw new Error("Failed to load transactions");
      const json = await res.json();
      setRecentTransactions((json || []).slice(0, 10));
    } catch (err) {
      // If your stock-transactions API returns populated productName, it will show here
      message.error(err.message);
    }
  }

  useEffect(() => {
    fetchSummary();
    fetchMovements();
    fetchCategories();
    fetchRecentTransactions();
  }, []);

  // Prepare pie data for categories
  const pieData = categories.map((c, i) => ({
    name: c._id || "Unknown", value: c.stockQty || c.totalStock || 0
  }));

  const recentCols = [
    { title: "Product", dataIndex: "productName", key: "productName" },
    { title: "Type", dataIndex: "type", key: "type" },
    { title: "Qty", dataIndex: "quantity", key: "quantity" },
    { title: "Reason", dataIndex: "reason", key: "reason" },
    { title: "Date", dataIndex: "createdAt", key: "createdAt", render: (d) => new Date(d).toLocaleString() },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20 }}>Analytics Dashboard</h1>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Total Products" value={summary.totalProducts} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Low Stock (<10)" value={summary.lowStock} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Suppliers" value={summary.totalSuppliers} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Inventory Value" value={`$${Number(summary.totalInventoryValue).toFixed(2)}`} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        <Col xs={24} md={16}>
          <Card title="Stock Movements (Last 30 days)">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={movements}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="IN" stroke="#00C49F" dot={false} />
                <Line type="monotone" dataKey="OUT" stroke="#FF4D4F" dot={false} />
                <Line type="monotone" dataKey="ADJUSTMENT" stroke="#FFBB28" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card title="Category Distribution (by stock)">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie dataKey="value" data={pieData} cx="50%" cy="50%" outerRadius={90} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row style={{ marginTop: 20 }}>
        <Col span={24}>
          <Card title="Recent Stock Transactions">
            <Table dataSource={recentTransactions} columns={recentCols} rowKey="_id" pagination={false} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
