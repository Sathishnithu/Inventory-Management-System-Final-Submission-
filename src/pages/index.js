import Link from "next/link";

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial", padding: 40, textAlign: "center" }}>
      <h1>📦 E-Commerce Inventory System</h1>
      <p style={{ marginBottom: 30 }}>Choose a section to manage:</p>

      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <Link href="/products">
          <div
            style={{
              padding: 20,
              border: "1px solid #ddd",
              borderRadius: 10,
              cursor: "pointer",
              background: "#f8f9fa",
              transition: "0.2s",
            }}
          >
            <h3>📦 Products</h3>
            <p>Manage product catalog</p>
          </div>
        </Link>

        <Link href="/suppliers">
          <div
            style={{
              padding: 20,
              border: "1px solid #ddd",
              borderRadius: 10,
              cursor: "pointer",
              background: "#f8f9fa",
            }}
          >
            <h3>🚚 Suppliers</h3>
            <p>Manage suppliers info</p>
          </div>
        </Link>

        <Link href="/orders">
          <div
            style={{
              padding: 20,
              border: "1px solid #ddd",
              borderRadius: 10,
              cursor: "pointer",
              background: "#f8f9fa",
            }}
          >
            <h3>🛒 Orders</h3>
            <p>Track customer orders</p>
          </div>
        </Link>

        <Link href="/stock-transactions">
          <div
            style={{
              padding: 20,
              border: "1px solid #ddd",
              borderRadius: 10,
              cursor: "pointer",
              background: "#f8f9fa",
            }}
          >
            <h3>📊 Stock Transactions</h3>
            <p>Log stock in & out</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
