import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  categoryItem: { type: String, required: true },
  date: { type: Number, required: true }
});
const ProductModel = mongoose.model.product || mongoose.model("Product", productSchema); 
export default ProductModel;  