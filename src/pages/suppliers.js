// import { Table } from "antd";

// export default function Suppliers() {
//   const dataSource = [
//     { key: 1, name: "ABC Corp", contact: "John Doe", email: "abc@example.com", products: 50 },
//     { key: 2, name: "XYZ Ltd", contact: "Jane Smith", email: "xyz@example.com", products: 30 },
//   ];

//   const columns = [
//     { title: "Name", dataIndex: "name", key: "name" },
//     { title: "Contact Person", dataIndex: "contact", key: "contact" },
//     { title: "Email", dataIndex: "email", key: "email" },
//     { title: "Products Supplied", dataIndex: "products", key: "products" },
//   ];

//   return (
//     <div>
//       <h1>Suppliers</h1>
//       <Table dataSource={dataSource} columns={columns} />
//     </div>
//   );
// }


import styles from "@/styles/pages.module.css"; 
import { Table } from "antd";

export default function Suppliers() {
  const dataSource = [
    { key: 1, name: "ABC Corp", contact: "John Doe", email: "abc@example.com", products: 50 },
    { key: 2, name: "XYZ Ltd", contact: "Jane Smith", email: "xyz@example.com", products: 30 },
  ];

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Contact Person", dataIndex: "contact", key: "contact" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Products Supplied", dataIndex: "products", key: "products" },
  ];

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Suppliers</h1>
      <div className={styles.customTable}>
        <Table dataSource={dataSource} columns={columns} pagination={false} />
      </div>
    </div>
  );
}
