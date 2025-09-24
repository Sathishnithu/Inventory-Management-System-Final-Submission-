import { Form, Upload, Input, Button } from "antd";
import { UploadOutlined } from "@ant-design/icons";

export default function MediaStep() {
  return (
    <>
      <Form.Item name="images" label="Product Images">
        <Upload listType="picture" beforeUpload={() => false} multiple>
          <Button icon={<UploadOutlined />}>Upload</Button>
        </Upload>
      </Form.Item>

      <Form.Item name="tags" label="Tags">
        <Input placeholder="Enter tags separated by commas" />
      </Form.Item>
    </>
  );
}
