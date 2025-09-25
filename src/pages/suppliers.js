import { useEffect, useState } from "react";
import { Button, Input, message, Modal, Form } from "antd";
import styles from "./suppliers.module.css"; // create this file

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [form] = Form.useForm();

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
    fetchSuppliers();
  }, []);

  // Add/Edit supplier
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

      const savedSupplier = await res.json();
      message.success(editingSupplier ? "Supplier updated!" : "Supplier added!");
      setEditingSupplier(null);
      setIsModalVisible(false);
      form.resetFields();

      // Update state without refetch
      setSuppliers((prev) => {
        if (editingSupplier) {
          return prev.map((s) => (s._id === savedSupplier._id ? savedSupplier : s));
        } else {
          return [...prev, savedSupplier];
        }
      });
    } catch (err) {
      message.error(err.message);
    }
  };

  // Open modal
  const openModal = (supplier = null) => {
    setEditingSupplier(supplier);
    form.setFieldsValue(supplier || {});
    setIsModalVisible(true);
  };

  // Delete supplier
  const deleteSupplier = async (id) => {
    setLoadingDelete(true);
    setSuppliers((prev) => prev.filter((s) => s._id !== id)); // optimistic update
    try {
      const res = await fetch(`/api/suppliers/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete supplier");
      message.success("Supplier deleted!");
    } catch (err) {
      message.error(err.message);
      fetchSuppliers(); // rollback if failed
    } finally {
      setLoadingDelete(false);
    }
  };

  const confirmDelete = (id) => {
    Modal.confirm({
      title: "Are you sure you want to delete this supplier?",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk() {
        deleteSupplier(id);
      },
    });
  };

  // Search/filter
  const handleSearch = (e) => {
    const text = e.target.value.toLowerCase();
    fetchSuppliers(); // reset before filtering
    setSuppliers((prev) =>
      prev.filter(
        (s) =>
          s.name.toLowerCase().includes(text) ||
          s.contactPerson.toLowerCase().includes(text) ||
          s.email.toLowerCase().includes(text)
      )
    );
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
        onChange={handleSearch}
      />

      <div className={styles.supplierGrid}>
        {suppliers.map((s) => (
          <div key={s._id} className={styles.supplierCard}>
            <div className={styles.supplierName}>{s.name}</div>
            <div>Contact: {s.contactPerson}</div>
            <div>Email: {s.email}</div>
            {s.phone && <div>Phone: {s.phone}</div>}
            <Button style={{ marginTop: 10 }} block onClick={() => openModal(s)}>
              Edit
            </Button>
            <Button
              style={{ marginTop: 10, backgroundColor: "#ff4d4f", color: "#fff" }}
              block
              onClick={() => confirmDelete(s._id)}
              loading={loadingDelete}
            >
              Delete
            </Button>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        title={editingSupplier ? "Edit Supplier" : "Add Supplier"}
        open={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Supplier name is required" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="contactPerson"
            label="Contact Person"
            rules={[{ required: true, message: "Contact person is required" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required" },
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
                pattern: /^\d*$/,
                message: "Phone must be numeric digits",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block className={styles.roundButton}>
            {editingSupplier ? "Update" : "Save"}
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
