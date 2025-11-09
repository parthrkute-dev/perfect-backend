import mongoose from "mongoose";

// Define the structure (schema) for your products
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  image: {
    type: String, // store image URL or filename
  },
  description: {
    type: String,
    default: "",
  },
});

// Create model from schema
const Product = mongoose.model("Product", productSchema);

export default Product;

