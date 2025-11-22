import express from "express";
import Product from "../models/Product.js";
import { authMiddleware, role } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();


router.post(
  "/product",
  authMiddleware,
  role("seller"),
  upload.array("brandImages", 10),
  async (req, res) => {
    try {
      const { productName, productDescription, brands } = req.body;

      if (!productName)
        return res.status(400).json({ message: "Product name required" });

      let parsedBrands = [];
      if (brands) parsedBrands = JSON.parse(brands);

      const files = req.files || [];

      parsedBrands = parsedBrands.map((b, idx) => {
        if (typeof b.imageIndex !== "undefined" && files[b.imageIndex]) {
          return {
            ...b,
            image: `/uploads/${files[b.imageIndex].filename}`,
          };
        }
        return b;
      });

      const product = await Product.create({
        productName,
        productDescription,
        seller: req.user._id,
        brands: parsedBrands,
      });

      res.status(201).json({ message: "Product created", product });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);


router.get("/products", authMiddleware, role("seller"), async (req, res) => {
  const page = parseInt(req.query.page || "1");
  const limit = parseInt(req.query.limit || "10");
  const skip = (page - 1) * limit;

  const total = await Product.countDocuments({ seller: req.user._id });
  const products = await Product.find({ seller: req.user._id })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
});

router.delete(
  "/product/:id",
  authMiddleware,
  role("seller"),
  async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);

      if (!product)
        return res.status(404).json({ message: "Not found" });

      if (product.seller.toString() !== req.user._id.toString())
        return res.status(403).json({ message: "Not allowed" });

      await product.deleteOne();

      res.json({ message: "Deleted" });
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
