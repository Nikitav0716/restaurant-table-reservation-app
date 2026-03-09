import express from "express";
import { addProduct, listProducts, removeProducts, singleproduct } from "../controllers/productControllers.js";
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

productRouter.post("/add", adminAuth, upload.single("image"), addProduct);
productRouter.get("/list", listProducts);
productRouter.post("/remove", adminAuth, removeProducts);
productRouter.get("/single/:id", singleproduct);

export default productRouter;