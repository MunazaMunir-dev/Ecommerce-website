import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Classic Black T-Shirt",
    description: "Premium cotton black t-shirt.",
    price: 2499,
    category: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    stock: 25,
    rating: 4.5,
    featured: true,
  },
  {
    name: "White Sneakers",
    description: "Modern comfortable sneakers for everyday wear.",
    price: 5999,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    stock: 15,
    rating: 4.7,
    featured: true,
  },
  {
    name: "Classic Wrist Watch",
    description: "Elegant watch for everyday and formal looks.",
    price: 7499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
    stock: 10,
    rating: 4.6,
    featured: true,
  },
  {
    name: "Women's Casual Dress",
    description: "Stylish and comfortable casual dress.",
    price: 4499,
    category: "Women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
    stock: 20,
    rating: 4.4,
    featured: true,
  },
  {
    name: "Leather Handbag",
    description: "Premium handbag with a modern design.",
    price: 6999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    stock: 12,
    rating: 4.8,
    featured: false,
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected ✅");

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Products added successfully ✅");

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed ❌");
    console.error(error.message);

    process.exit(1);
  }
};

seedProducts();