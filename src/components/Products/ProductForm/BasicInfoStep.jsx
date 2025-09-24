import { Form, Input, Select } from "antd";

export default function BasicInfoStep() {
  return (
    <>
      <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
        <Input placeholder="Enter product name" />
      </Form.Item>

      <Form.Item name="sku" label="SKU" rules={[{ required: true }]}>
        <Input placeholder="Enter unique SKU" />
      </Form.Item>

      <Form.Item name="description" label="Description">
        <Input.TextArea rows={3} />
      </Form.Item>

      <Form.Item name="category" label="Category" rules={[{ required: true }]}>
        <Select placeholder="Select category">
          <Select.Option value="electronics">Electronics</Select.Option>
          <Select.Option value="fashion">Fashion</Select.Option>
          <Select.Option value="home">Home</Select.Option>
        </Select>
      </Form.Item>
    </>
  );
}
