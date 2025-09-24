import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    totalSuppliers: 0
  });

  // Fetch stats from API (you can create /api/analytics/stats)
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/analytics/inventory"); // Make sure this API exists
        if (!res.ok) throw new Error("Failed to fetch stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #6a11cb, #2575fc)",
      color: "white",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: "40px 20px"
    }}>
      <h1 style={{ fontSize: "3rem", textAlign: "center", marginBottom: "20px" }}>
        Welcome to Your Inventory System
      </h1>
      <p style={{ fontSize: "1.2rem", textAlign: "center", marginBottom: "40px" }}>
        Manage products, suppliers, and stock efficiently.
      </p>

      {/* Stats Cards */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        marginBottom: "50px"
      }}>
        <StatCard title="Total Products" value={stats.totalProducts} />
        <StatCard title="Low Stock" value={stats.lowStock} bgColor="#ff4d4f" />
        <StatCard title="Total Suppliers" value={stats.totalSuppliers} bgColor="#52c41a" />
      </div>

      {/* Quick Links */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <Link href="/dashboard" style={cardStyle}>Dashboard</Link>
        <Link href="/products" style={cardStyle}>Products</Link>
        <Link href="/suppliers" style={cardStyle}>Suppliers</Link>
        <Link href="/inventory" style={cardStyle}>Inventory</Link>
      </div>
    </div>
  );
}

// Stats Card Component
function StatCard({ title, value, bgColor = "#1890ff" }) {
  return (
    <div style={{
      background: bgColor,
      padding: "20px 40px",
      borderRadius: "10px",
      textAlign: "center",
      minWidth: "150px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
    }}>
      <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{title}</h3>
      <p style={{ margin: 0, fontSize: "2rem", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "#2575fc",
  padding: "20px 30px",
  borderRadius: "10px",
  fontWeight: "bold",
  fontSize: "1.1rem",
  textDecoration: "none",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  transition: "all 0.3s ease",
  cursor: "pointer"
};
