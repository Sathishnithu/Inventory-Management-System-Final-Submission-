import { useEffect, useState } from "react";
import { Button, Input, message, Modal, Form } from "antd";
import styles from "./suppliers.module.css";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [form] = Form.useForm();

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
    fetchSuppliers();
  }, []);

  const handleFinish = async (values) => {
    try {
      let res;
      if (editingSupplier) {
        res = await fetch(`/api/suppliers/${editingSupplier._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        res = await fetch("/api/suppliers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }
      if (!res.ok) throw new Error("Failed to save supplier");
      message.success(editingSupplier ? "Supplier updated!" : "Supplier added!");
      form.resetFields();
      setEditingSupplier(null);
      setIsModalVisible(false);
      fetchSuppliers();
    } catch (err) {
      message.error(err.message);
    }
  };

  const openModal = (supplier = null) => {
    setEditingSupplier(supplier);
    form.setFieldsValue(supplier || {});
    setIsModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/suppliers/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete supplier");
      message.success("Supplier deleted!");
      fetchSuppliers();
    } catch (err) {
      message.error(err.message);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Suppliers</h1>
        <Button className={styles.addButton} onClick={() => openModal()}>
          + Add Supplier
        </Button>
      </div>

      <Input
        placeholder="Search suppliers..."
        className={styles.searchInput}
        onChange={(e) => {
          const text = e.target.value.toLowerCase();
          setSuppliers((prev) =>
            prev.filter(
              (s) =>
                s.name.toLowerCase().includes(text) ||
                s.contactPerson?.toLowerCase().includes(text) ||
                s.email?.toLowerCase().includes(text)
            )
          );
        }}
      />

      <div className={styles.supplierList}>
        {suppliers.map((s) => (
          <div key={s._id} className={styles.supplierCard}>
            <div className={styles.supplierName}>{s.name}</div>
            <div>Contact: {s.contactPerson}</div>
            <div>Email: {s.email}</div>
            <div>Phone: {s.phone || "-"}</div>
            <div className={styles.actions}>
              <Button onClick={() => openModal(s)}>Edit</Button>
              <Button danger onClick={() => handleDelete(s._id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        title={editingSupplier ? "Edit Supplier" : "Add Supplier"}
        open={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="contactPerson"
            label="Contact Person"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true },
              { type: "email", message: "Invalid email format" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone"
            rules={[
              {
                pattern: /^[0-9]*$/,
                message: "Phone must be numeric digits",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            {editingSupplier ? "Update" : "Save"}
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
