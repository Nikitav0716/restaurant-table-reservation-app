import express from "express";
import adminLogin from "../controllers/usercontrollers.js";

const router = express.Router();

// Use controller instead of dummy response
router.post("/admin", adminLogin);

export default router;