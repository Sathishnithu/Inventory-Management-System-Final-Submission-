import { useState, useEffect } from "react";
import { Form, Input, Button, Steps, InputNumber, message, Select } from "antd";

const { Step } = Steps;
const { Option } = Select;

export default function ProductForm({ initialValues, onSuccess }) {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => { if (initialValues) form.setFieldsValue(initialValues); }, [initialValues, form]);

  // Fetch suppliers for dropdown
  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const res = await fetch("/api/suppliers");
        if (!res.ok) throw new Error("Failed to fetch suppliers");
        const data = await res.json();
        setSuppliers(data);
      } catch (err) {
        message.error("❌ " + err.message);
      }
    };
    fetchSuppliers();
  }, []);

  const handleFinish = async (values) => {
    try {
      // Optional: backend SKU uniqueness check
      const res = await fetch(
        initialValues ? `/api/products/${initialValues._id}` : "/api/products",
        {
          method: initialValues ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );
      if (!res.ok) throw new Error("Failed to save product");

      message.success(initialValues ? "✅ Product updated!" : "✅ Product added!");
      form.resetFields();
      if (onSuccess) onSuccess();
    } catch (err) {
      message.error("❌ " + err.message);
    }
  };

  const steps = [
    {
      title: "Basic Info",
      content: (
        <>
          <Form.Item
            name="name"
            label="Product Name"
            rules={[{ required: true, message: "Please enter product name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="sku"
            label="SKU"
            rules={[
              { required: true, message: "Please enter SKU" },
              { min: 3, message: "SKU must be at least 3 characters" },
            ]}
          >
            <Input />
          </Form.Item>
        </>
      ),
    },
    {
      title: "Pricing & Supplier",
      content: (
        <>
          <Form.Item
            name="price"
            label="Price"
            rules={[
              { required: true, message: "Please enter price" },
              { type: "number", min: 0, message: "Price must be at least 0" },
            ]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="stock"
            label="Stock Quantity"
            rules={[
              { required: true, message: "Please enter stock quantity" },
              { type: "number", min: 0, message: "Stock must be at least 0" },
            ]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="supplierId"
            label="Supplier"
            rules={[{ required: true, message: "Please select supplier" }]}
          >
            <Select placeholder="Select a supplier">
              {suppliers.map((s) => (
                <Option key={s._id} value={s._id}>
                  {s.name} ({s.email})
                </Option>
              ))}
            </Select>
          </Form.Item>
        </>
      ),
    },
    {
      title: "Description",
      content: (
        <Form.Item name="description" label="Description">
          <Input.TextArea rows={4} />
        </Form.Item>
      ),
    },
  ];

  return (
    <div>
      <Steps current={current} style={{ marginBottom: 20 }}>
        {steps.map((item) => (
          <Step key={item.title} title={item.title} />
        ))}
      </Steps>

      <Form form={form} layout="vertical" onFinish={handleFinish} style={{ marginTop: 20 }}>
        {steps[current].content}

        <div style={{ marginTop: 20 }}>
          {current > 0 && (
            <Button onClick={() => setCurrent(current - 1)} style={{ marginRight: 8 }}>
              Previous
            </Button>
          )}
          {current < steps.length - 1 && (
            <Button type="primary" onClick={() => setCurrent(current + 1)}>
              Next
            </Button>
          )}
          {current === steps.length - 1 && <Button type="primary" htmlType="submit">{initialValues ? "Update" : "Submit"}</Button>}
        </div>
      </Form>
    </div>
  );
}
