import { Form, InputNumber } from "antd";

export default function InventoryStep() {
  return (
    <>
      <Form.Item name="currentStock" label="Current Stock" rules={[{ required: true }]}>
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="minimumStock" label="Minimum Stock">
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="maximumStock" label="Maximum Stock">
        <InputNumber min={1} style={{ width: "100%" }} />
      </Form.Item>
    </>
  );
}
