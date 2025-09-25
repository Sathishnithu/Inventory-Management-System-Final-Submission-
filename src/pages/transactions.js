import { useEffect, useState } from "react";
import { Table, Tag } from "antd";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch("/api/stock-transactions");
        if (!res.ok) throw new Error("Failed to fetch transactions");
        const data = await res.json();
        setTransactions(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTransactions();
  }, []);

  const columns = [
    { title: "Product Name", dataIndex: ["product", "name"], key: "name" },
    { title: "SKU", dataIndex: ["product", "sku"], key: "sku" },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (t) => (
        <Tag color={t === "IN" ? "green" : t === "OUT" ? "red" : "orange"}>{t}</Tag>
      ),
    },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Reason", dataIndex: "reason", key: "reason" },
    { title: "Performed By", dataIndex: "performedBy", key: "performedBy" },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => new Date(date).toLocaleString(),
    },
  ];

  return <Table dataSource={transactions} columns={columns} rowKey="_id" />;
}
