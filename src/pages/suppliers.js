import { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, message, Space, Popconfirm } from "antd";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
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

  // Add / Edit supplier handler
  const handleFinish = async (values) => {
    try {
      let res;
      if (editingSupplier) {
        // Edit supplier
        res = await fetch(`/api/suppliers/${editingSupplier._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        // Add supplier
        res = await fetch("/api/suppliers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }

      if (!res.ok) throw new Error("Failed to save supplier");

      message.success(editingSupplier ? "Supplier updated!" : "Supplier added!");
      setIsModalVisible(false);
      form.resetFields();
      setEditingSupplier(null);
      fetchSuppliers();
    } catch (err) {
      message.error(err.message);
    }
  };

  // Delete supplier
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

  // Table columns
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Contact Person", dataIndex: "contactPerson", key: "contactPerson" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>
          <Button
            onClick={() => {
              setEditingSupplier(record);
              form.setFieldsValue(record);
              setIsModalVisible(true);
            }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete this supplier?"
            onConfirm={() => handleDelete(record._id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Suppliers</h1>
      <Button
        type="primary"
        onClick={() => {
          setEditingSupplier(null);
          form.resetFields();
          setIsModalVisible(true);
        }}
        style={{ marginBottom: 16 }}
      >
        + Add Supplier
      </Button>

      <Table rowKey="_id" dataSource={suppliers} columns={columns} />

      {/* Add / Edit Supplier Modal */}
      <Modal
        title={editingSupplier ? "Edit Supplier" : "Add Supplier"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            label="Supplier Name"
            name="name"
            rules={[{ required: true, message: "Supplier Name is required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Contact Person"
            name="contactPerson"
            rules={[{ required: true, message: "Contact Person is required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Phone (Optional)"
            name="phone"
            rules={[{ pattern: /^[0-9]*$/, message: "Phone must be numeric digits only" }]}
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
