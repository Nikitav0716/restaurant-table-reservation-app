import express from "express";
import { addReservation, listReservations } from "../controllers/reservationControllers.js";

const router = express.Router();

router.post("/add", addReservation);
router.get("/list", listReservations);

export default router;
