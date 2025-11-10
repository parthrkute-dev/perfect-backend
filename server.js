// Import required packages
const express = require("express");
const cors = require("cors");

// Create the Express app
const app = express();

// Middleware
app.use(cors()); // allows frontend requests
app.use(express.json()); // parse incoming JSON

// Root route
app.get("/", (req, res) => {
  res.send("✅ Backend is running successfully!");
});

// Example API route
app.get("/api/products", (req, res) => {
  const products = [
    { id: 1, name: "Product A" },
    { id: 2, name: "Product B" },
  ];
  res.json(products);
});

// Dynamic Port (important for Render)
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

