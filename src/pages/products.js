// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Button, message } from "antd";
// import { AgGridReact } from "ag-grid-react";

// export default function ProductsPage() {
//   const [rowData, setRowData] = useState([]);
//   const [gridApi, setGridApi] = useState(null);

//   // Fetch products from API
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get("/api/products");
//       setRowData(res.data);
//     } catch (error) {
//       console.error(error);
//       message.error("Failed to fetch products");
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const columnDefs = [
//     { headerName: "Name", field: "name", sortable: true, filter: true },
//     { headerName: "SKU", field: "sku", sortable: true, filter: true },
//     { headerName: "Category", field: "category", sortable: true, filter: true },
//     { headerName: "Brand", field: "brand", sortable: true, filter: true },
//     { headerName: "Price", field: "price", sortable: true },
//     { headerName: "Stock", field: "currentStock", sortable: true },
//     {
//       headerName: "Actions",
//       field: "actions",
//       cellRendererFramework: (params) => (
//         <div>
//           <Button
//             type="link"
//             onClick={() => alert("Edit " + params.data.name)}
//           >
//             Edit
//           </Button>
//           <Button
//             type="link"
//             danger
//             onClick={() => alert("Delete " + params.data.name)}
//           >
//             Delete
//           </Button>
//         </div>
//       ),
//     },
//   ];

//   const onGridReady = (params) => {
//     setGridApi(params.api);
//   };

//   return (
//     <div style={{ padding: "16px" }}>
//       <h1>Products</h1>
//       <Button type="primary" style={{ marginBottom: "16px" }}>
//         + Add Product
//       </Button>

//       <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
//         <AgGridReact
//           rowData={rowData}
//           columnDefs={columnDefs}
//           pagination={true}
//           paginationPageSize={10}
//           onGridReady={onGridReady}
//         />
//       </div>
//     </div>
//   );
// }




import styles from "@/styles/pages.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "antd";
import { AgGridReact } from "ag-grid-react";

export default function ProductsPage() {
  const [rowData, setRowData] = useState([]);

  useEffect(() => {
    axios.get("/api/products").then((res) => setRowData(res.data));
  }, []);

  const columnDefs = [
    { headerName: "Name", field: "name", sortable: true, filter: true },
    { headerName: "SKU", field: "sku", sortable: true, filter: true },
    { headerName: "Category", field: "category", filter: true },
    { headerName: "Brand", field: "brand" },
    { headerName: "Price", field: "price" },
    { headerName: "Stock", field: "currentStock" },
  ];

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Products</h1>
      <Button type="primary" style={{ marginBottom: 16 }}>
        + Add Product
      </Button>

      <div className={`${styles.customTable} ag-theme-alpine`} style={{ height: 500 }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
        />
      </div>
    </div>
  );
}
