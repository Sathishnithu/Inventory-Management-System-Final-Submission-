import { useEffect, useState } from "react";
import { Button, Input, message, Modal, Form, Select, Popconfirm } from "antd";
import styles from "./products.module.css"; // your CSS module

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  const [isStockModalVisible, setIsStockModalVisible] = useState(false);
  const [stockProduct, setStockProduct] = useState(null);
  const [stockValue, setStockValue] = useState(0);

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

  // Fetch suppliers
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
  }, []);

  // Add / Edit Product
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

  // Delete product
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

  // Stock Update
  const openStockModal = (product) => {
    setStockProduct(product);
    setStockValue(product.currentStock);
    setIsStockModalVisible(true);
  };

  const handleStockUpdate = async () => {
    try {
      const res = await fetch(`/api/products/${stockProduct._id}/stock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: Number(stockValue) }),
      });
      if (!res.ok) throw new Error("Failed to update stock");
      message.success("Stock updated successfully!");
      setIsStockModalVisible(false);
      fetchProducts();
    } catch (err) {
      message.error(err.message);
    }
  };

  // Stock color
  const getStockClass = (stock) => {
    if (stock < 10) return styles.lowStock;
    if (stock < 50) return styles.mediumStock;
    return styles.highStock;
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
          fetchProducts(); // reset before filter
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
            <div className={`${styles.stockStatus} ${getStockClass(p.currentStock)}`}>
              Stock: {p.currentStock}
            </div>
            <Button style={{ marginTop: 10 }} block onClick={() => openModal(p)}>
              Edit
            </Button>
            <Button style={{ marginTop: 10 }} block onClick={() => openStockModal(p)}>
              Update Stock
            </Button>
            <Popconfirm
              title="Are you sure delete this product?"
              onConfirm={() => handleDelete(p._id)}
              okText="Yes"
              cancelText="No"
            >
              <Button danger block style={{ marginTop: 10 }}>
                Delete
              </Button>
            </Popconfirm>
          </div>
        ))}
      </div>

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

      {/* Stock Modal */}
      <Modal
        title={`Update Stock: ${stockProduct?.name}`}
        open={isStockModalVisible}
        onCancel={() => setIsStockModalVisible(false)}
        footer={null}
      >
        <Input
          type="number"
          value={stockValue}
          onChange={(e) => setStockValue(e.target.value)}
        />
        <Button type="primary" block style={{ marginTop: 10 }} onClick={handleStockUpdate}>
          Update
        </Button>
      </Modal>
    </div>
  );
}
