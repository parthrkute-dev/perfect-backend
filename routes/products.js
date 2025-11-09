import express from "express";
const router = express.Router();

// Sample route
router.get("/", (req, res) => {
  res.send("Product route working!");
});

export default router;

