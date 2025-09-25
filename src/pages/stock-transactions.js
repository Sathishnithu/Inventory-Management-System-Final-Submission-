import { useEffect, useState } from "react";
import { Table, Button, Select, InputNumber, message, Modal, Form, DatePicker } from "antd";
import styles from "./stock-transactions.module.css"; // create this file
import moment from "moment";

export default function StockTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // Fetch products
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

  // Fetch stock transactions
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
    fetchProducts();
    fetchTransactions();
  }, []);

  // Add new stock transaction
  const handleFinish = async (values) => {
    try {
      const res = await fetch("/api/stock-transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: values.productId,
          type: values.type,
          quantity: values.quantity,
          reason: values.reason,
          performedBy: values.performedBy,
          referenceId: values.referenceId,
          notes: values.notes,
          createdAt: values.date ? values.date.toISOString() : new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error("Failed to save transaction");
      message.success("Stock transaction saved!");
      form.resetFields();
      setIsModalVisible(false);
      fetchTransactions();
    } catch (err) {
      message.error(err.message);
    }
  };

  const columns = [
    { title: "Product", dataIndex: "productName", key: "productName" },
    { title: "Type", dataIndex: "type", key: "type" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Reason", dataIndex: "reason", key: "reason" },
    { title: "Performed By", dataIndex: "performedBy", key: "performedBy" },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => moment(date).format("YYYY-MM-DD HH:mm"),
    },
  ];

  // Map product names for display
  const mappedTransactions = transactions.map((t) => ({
    ...t,
    productName: products.find((p) => p._id === t.productId)?.name || "Unknown",
  }));

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Stock Transactions</h1>
        <Button className={styles.addButton} onClick={() => setIsModalVisible(true)}>
          + Add Transaction
        </Button>
      </div>

      <Table
        dataSource={mappedTransactions}
        columns={columns}
        rowKey={(record) => record._id}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="Add Stock Transaction"
        open={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="productId"
            label="Product"
            rules={[{ required: true, message: "Please select a product" }]}
          >
            <Select placeholder="Select product">
              {products.map((p) => (
                <Select.Option key={p._id} value={p._id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="type"
            label="Type"
            rules={[{ required: true, message: "Please select a type" }]}
          >
            <Select placeholder="Select type">
              <Select.Option value="IN">IN</Select.Option>
              <Select.Option value="OUT">OUT</Select.Option>
              <Select.Option value="ADJUSTMENT">ADJUSTMENT</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="quantity"
            label="Quantity"
            rules={[{ required: true, message: "Please enter quantity" }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="reason"
            label="Reason"
            rules={[{ required: true, message: "Please enter reason" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="performedBy" label="Performed By">
            <Input />
          </Form.Item>

          <Form.Item name="referenceId" label="Reference ID">
            <Input />
          </Form.Item>

          <Form.Item name="notes" label="Notes">
            <Input />
          </Form.Item>

          <Form.Item name="date" label="Date">
            <DatePicker showTime style={{ width: "100%" }} />
          </Form.Item>

          <Button type="primary" htmlType="submit" block className={styles.roundButton}>
            Save Transaction
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
