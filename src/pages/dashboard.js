import { Card } from "antd";
import "@/styles/pages.module.css";

export default function Dashboard() {
  return (
    <div className="pageContainer">
      <h1 className="page-title">Dashboard</h1>

      <div className="cards-container">
        <Card className="custom-card" bordered={false}>
          <h3>Total Products</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>150</p>
        </Card>
        <Card className="custom-card" bordered={false}>
          <h3>Low Stock Alerts</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#f5222d" }}>12</p>
        </Card>
        <Card className="custom-card" bordered={false}>
          <h3>Total Suppliers</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>20</p>
        </Card>
        <Card className="custom-card" bordered={false}>
          <h3>Total Stock Value</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#52c41a" }}>$45,000</p>
        </Card>
      </div>

      <Card className="custom-card" style={{ marginTop: 24 }}>
        <h2>Recent Activity</h2>
        <ul>
          <li>Product A stock increased by 50</li>
          <li>Product B stock decreased by 10</li>
          <li>New supplier added: XYZ Corp</li>
        </ul>
      </Card>
    </div>
  );
}
