import { useEffect, useState } from "react";
import { Table, message, Button, Input, Modal, Form } from "antd";
import styles from "./stock-transactions.module.css";

export default function StockTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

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

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      message.error(err.message);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchProducts();
  }, []);

  const handleFinish = async (values) => {
    try {
      const res = await fetch("/api/stock-transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to add transaction");
      message.success("Stock transaction added!");
      form.resetFields();
      setIsModalVisible(false);
      fetchTransactions();
      fetchProducts(); // update currentStock
    } catch (err) {
      message.error(err.message);
    }
  };

  const columns = [
    { title: "Product", dataIndex: "productName", key: "productName" },
    { title: "Type", dataIndex: "type", key: "type" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Date", dataIndex: "date", key: "date" },
  ];

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Stock Transactions</h1>
        <Button onClick={() => setIsModalVisible(true)}>+ Add Transaction</Button>
      </div>

      <Table
        dataSource={transactions.map((t) => ({ ...t, key: t._id }))}
        columns={columns}
        pagination={false}
      />

      <Modal
        title="Add Stock Transaction"
        open={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="productId" label="Product" rules={[{ required: true }]}>
            <select>
              {products.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </Form.Item>
          <Form.Item name="type" label="Type" rules={[{ required: true }]}>
            <select>
              <option value="IN">IN</option>
              <option value="OUT">OUT</option>
            </select>
          </Form.Item>
          <Form.Item name="quantity" label="Quantity" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Add
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
