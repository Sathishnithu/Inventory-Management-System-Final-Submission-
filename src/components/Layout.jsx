import { Layout, Menu } from "antd";
import Link from "next/link";

const { Header, Sider, Content } = Layout;

export default function AppLayout({ children }) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider>
        <Menu theme="dark" mode="inline">
          <Menu.Item key="1"><Link href="/dashboard">Dashboard</Link></Menu.Item>
          <Menu.Item key="2"><Link href="/products">Products</Link></Menu.Item>
          <Menu.Item key="3"><Link href="/suppliers">Suppliers</Link></Menu.Item>
          <Menu.Item key="4"><Link href="/inventory">Inventory</Link></Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header style={{ color: "#fff" }}>E-commerce Inventory</Header>
        <Content style={{ margin: "16px" }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
