import { useEffect, useState } from "react";
import { Table, message } from "antd";

export default function InventoryPage() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await fetch("/api/stock-transactions");
      if (!res.ok) throw new Error("Failed to fetch transactions");
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      message.error(err.message);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const columns = [
    { title: "Product", dataIndex: "productName", key: "productName" },
    { title: "Type", dataIndex: "type", key: "type" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Reason", dataIndex: "reason", key: "reason" },
    { title: "Performed By", dataIndex: "performedBy", key: "performedBy" },
    { title: "Date", dataIndex: "createdAt", key: "createdAt" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Stock Transactions</h1>
      <Table
        rowKey="_id"
        dataSource={transactions}
        columns={columns}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
