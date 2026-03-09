import productModel from "../models/productModels.js";
import { v2 as cloudinary } from "Cloudinary";


// 🔹 ADD PRODUCT
const addProduct = async (req, res) => {
  try {

    const { name, price, description, categoryItem } = req.body;
    const image = req.file;

    let imageUrl = "";

    // If image exists upload to cloudinary
    if (image) {
      const result = await cloudinary.uploader.upload(image.path, {
        resource_type: "image",
      });

      imageUrl = result.secure_url;

    } else {
      // If no image uploaded
      imageUrl = imageUrl = "https://example.com/pizza2.png";
    }

    const productData = {
      name,
      description,
      categoryItem,
      price: Number(price),
      imageUrl,
      date: Date.now(),
    };

    console.log(productData);

    const product = new productModel(productData);
    await product.save();

    res.json({
      success: true,
      message: "Product added successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 🔹 LIST PRODUCTS
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// 🔹 REMOVE PRODUCT
const removeProducts = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product removed" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// 🔹 SINGLE PRODUCT
const singleproduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export {
  addProduct,
  listProducts,
  removeProducts,
  singleproduct,
};