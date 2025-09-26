import { useEffect, useState } from "react";
import { Button, Input, message, Modal, Form } from "antd";
import styles from "./orders.module.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data);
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
    fetchOrders();
    fetchProducts();
  }, []);

  const handleFinish = async (values) => {
    try {
      // Calculate total price
      const product = products.find((p) => p._id === values.productId);
      if (!product) throw new Error("Product not found");
      values.totalPrice = product.price * values.quantity;

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to create order");
      message.success("Order created!");
      form.resetFields();
      setIsModalVisible(false);
      fetchOrders();
    } catch (err) {
      message.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete order");
      message.success("Order deleted!");
      fetchOrders();
    } catch (err) {
      message.error(err.message);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Orders</h1>
        <Button onClick={() => setIsModalVisible(true)}>+ Add Order</Button>
      </div>

      <div className={styles.ordersList}>
        {orders.map((o) => (
          <div key={o._id} className={styles.orderCard}>
            <div>Product: {o.productName}</div>
            <div>Quantity: {o.quantity}</div>
            <div>Total Price: ${o.totalPrice}</div>
            <div>Date: {new Date(o.date).toLocaleString()}</div>
            <Button danger onClick={() => handleDelete(o._id)}>Delete</Button>
          </div>
        ))}
      </div>

      <Modal
        title="Create Order"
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
          <Form.Item name="quantity" label="Quantity" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Create Order
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
