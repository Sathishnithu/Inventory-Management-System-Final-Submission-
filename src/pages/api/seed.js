import connectToDatabase from "../../lib/mongodb";
import Product from "../../models/Product";

export default async function handler(req, res) {
  try {
    await connectToDatabase();

    // Clear old products
    await Product.deleteMany();

    // Insert sample products
    const products = await Product.insertMany([
      {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with USB receiver",
        price: 799,
        stock: 100,
        category: "Electronics",
        supplier: "Logitech",
      },
      {
        name: "Gaming Keyboard",
        description: "RGB mechanical keyboard",
        price: 2499,
        stock: 50,
        category: "Electronics",
        supplier: "Razer",
      },
      {
        name: "Office Chair",
        description: "Ergonomic office chair with lumbar support",
        price: 8999,
        stock: 20,
        category: "Furniture",
        supplier: "Ikea",
      },
    ]);

    res.status(200).json({ message: "Database seeded!", products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Seeding failed" });
  }
}
