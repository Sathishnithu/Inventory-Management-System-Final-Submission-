import { Form, InputNumber, Select } from "antd";

export default function PricingStep() {
  return (
    <>
      <Form.Item name="price" label="Selling Price" rules={[{ required: true }]}>
        <InputNumber min={1} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="costPrice" label="Cost Price" rules={[{ required: true }]}>
        <InputNumber min={1} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="supplierId" label="Supplier">
        <Select placeholder="Select supplier">
          {/* Later we fetch from API */}
          <Select.Option value="supplier1">Supplier 1</Select.Option>
          <Select.Option value="supplier2">Supplier 2</Select.Option>
        </Select>
      </Form.Item>
    </>
  );
}
