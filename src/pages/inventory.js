// pages/inventory.js
import { Table } from "antd";
import styles from "@/styles/pages.module.css"; // CSS Modules import

export default function Inventory() {
  const dataSource = [
    { key: 1, product: "Product A", stock: 150, minStock: 50, maxStock: 200 },
    { key: 2, product: "Product B", stock: 30, minStock: 20, maxStock: 100 },
  ];

  const columns = [
    { title: "Product", dataIndex: "product", key: "product" },
    { title: "Current Stock", dataIndex: "stock", key: "stock" },
    { title: "Minimum Stock", dataIndex: "minStock", key: "minStock" },
    { title: "Maximum Stock", dataIndex: "maxStock", key: "maxStock" },
  ];

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Inventory</h1>
      <div className={styles.customTable}>
        <Table dataSource={dataSource} columns={columns} pagination={false} />
      </div>
    </div>
  );
}
