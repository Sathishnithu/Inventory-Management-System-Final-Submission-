import { io } from "socket.io-client";
let socket;
import { useEffect, useState } from "react";
import { Button, Input, message, Modal, Form, Select } from "antd";
import styles from "./products.module.css";
import BarcodeReader from "react-barcode-reader";


export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();
  const [stockModalVisible, setStockModalVisible] = useState(false);
  const [stockProduct, setStockProduct] = useState(null);
  const [stockForm] = Form.useForm();

  // Fetch Products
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

  // Fetch Suppliers
  const fetchSuppliers = async () => {
    try {
      const res = await fetch("/api/suppliers");
      if (!res.ok) throw new Error("Failed to fetch suppliers");
      const data = await res.json();
      setSuppliers(data);
    } catch (err) {
      message.error(err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSuppliers();
    socket = io();

      socket.on("stock-updated", (updatedProduct) => {
      setProducts((prev) =>
      prev.map((p) => (p._id === updatedProduct._id ? updatedProduct : p))
       );
    });
  }, []);
  
  // Add/Edit Product
  const handleFinish = async (values) => {
    try {
      let res;
      if (editingProduct) {
        res = await fetch(`/api/products/${editingProduct._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }
      if (!res.ok) throw new Error("Failed to save product");
      message.success(editingProduct ? "Product updated!" : "Product added!");
      form.resetFields();
      setEditingProduct(null);
      setIsModalVisible(false);
      fetchProducts();
    } catch (err) {
      message.error(err.message);
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete product");
      message.success("Product deleted!");
      fetchProducts();
    } catch (err) {
      message.error(err.message);
    }
  };

  // Open Add/Edit Modal
  const openModal = (product = null) => {
    setEditingProduct(product);
    form.setFieldsValue(product || {});
    setIsModalVisible(true);
  };

  // Open Stock Update Modal
  const openStockModal = (product) => {
    setStockProduct(product);
    stockForm.setFieldsValue({ currentStock: product.currentStock });
    setStockModalVisible(true);
  };

  // Handle Stock Update
  const handleStockUpdate = async (values) => {
    try {
      const res = await fetch(`/api/products/${stockProduct._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentStock: values.currentStock }),
      });
      if (!res.ok) throw new Error("Failed to update stock");
      message.success("Stock updated!");

      setStockModalVisible(false);
      fetchProducts();

      socket.emit("update-stock", updatedProduct);
    } catch (err) {
      message.error(err.message);
    }
  };
  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Products</h1>
        <Button className={styles.addButton} onClick={() => openModal()}>
          + Add Product
        </Button>
      </div>

      <Input
        placeholder="Search products..."
        className={styles.searchInput}
        onChange={(e) => {
          const text = e.target.value.toLowerCase();
          setProducts((prev) =>
            prev.filter(
              (p) =>
                p.name.toLowerCase().includes(text) ||
                p.sku.toLowerCase().includes(text) ||
                p.category.toLowerCase().includes(text)
            )
          );
        }}
      />

      <div className={styles.productGrid}>
        {products.map((p) => (
          <div key={p._id} className={styles.productCard}>
            <div className={styles.productName}>{p.name}</div>
            <div className={styles.productSKU}>SKU: {p.sku}</div>
            <div>Category: {p.category}</div>
            <div>Brand: {p.brand}</div>
            <div className={styles.productPrice}>${p.price}</div>
            <div className={styles.stockStatus}>Stock: {p.currentStock}</div>
            <Button style={{ marginTop: 5 }} block onClick={() => openModal(p)}>
              Edit
            </Button>
            <Button
              style={{ marginTop: 5 }}
              danger
              block
              onClick={() => handleDelete(p._id)}
            >
              Delete
            </Button>
            <Button
              style={{ marginTop: 5 }}
              type="primary"
              block
              onClick={() => openStockModal(p)}
            >
              Update Stock
            </Button>
          </div>
          
        ))}
      </div>
      
      <BarcodeReader
  onError={(err) => console.error(err)}
  onScan={(sku) => {
    const found = products.find(p => p.sku === sku);
    if(found) {
      alert(`Product scanned: ${found.name} (Stock: ${found.currentStock})`);
    } else {
      alert("Product not found!");
    }
  }}
/>

      {/* Add/Edit Modal */}
      <Modal
        title={editingProduct ? "Edit Product" : "Add Product"}
        open={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="sku" label="SKU" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="brand" label="Brand" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="costPrice" label="Cost Price" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="supplierId" label="Supplier" rules={[{ required: true }]}>
            <Select>
              {suppliers.map((s) => (
                <Select.Option key={s._id} value={s._id}>
                  {s.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            {editingProduct ? "Update" : "Save"}
          </Button>
        </Form>
      </Modal>

      {/* Stock Update Modal */}
      <Modal
        title="Update Stock"
        open={stockModalVisible}
        footer={null}
        onCancel={() => setStockModalVisible(false)}
      >
        <Form form={stockForm} layout="vertical" onFinish={handleStockUpdate}>
          <Form.Item
            name="currentStock"
            label="Current Stock"
            rules={[{ required: true, message: "Enter stock quantity" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Update Stock
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
