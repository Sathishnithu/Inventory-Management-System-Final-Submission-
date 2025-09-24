import { useEffect } from "react";
import { Form, Input, Button, message } from "antd";

export default function SupplierForm({ initialValues, onSuccess }) {
  const [form] = Form.useForm();

  useEffect(() => { if (initialValues) form.setFieldsValue(initialValues); }, [initialValues, form]);

  const handleFinish = async (values) => {
    try {
      const res = await fetch(initialValues ? `/api/suppliers/${initialValues._id}` : "/api/suppliers", {
        method: initialValues ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to save supplier");

      message.success(initialValues ? "✅ Supplier updated!" : "✅ Supplier added!");
      form.resetFields();
      if (onSuccess) onSuccess();
    } catch (err) {
      message.error("❌ " + err.message);
    }
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} style={{ marginTop: 20 }}>
      <Form.Item
        name="name"
        label="Supplier Name"
        rules={[{ required: true, message: "Please enter supplier name" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="contactPerson"
        label="Contact Person"
        rules={[{ required: true, message: "Please enter contact person" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Please enter email" },
          { type: "email", message: "Please enter valid email" },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item name="phone" label="Phone" rules={[{ pattern: /^[0-9]{10,15}$/, message: "Invalid phone number" }]}>
        <Input />
      </Form.Item>

      <Button type="primary" htmlType="submit" block>
        {initialValues ? "Update Supplier" : "Add Supplier"}
      </Button>
    </Form>
  );
}
