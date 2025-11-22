import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema({
  name: String,
  detail: String,
  image: String,
  price: Number,
});

const ProductSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true },
    productDescription: { type: String },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    brands: [BrandSchema],
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", ProductSchema);
export default Product;
