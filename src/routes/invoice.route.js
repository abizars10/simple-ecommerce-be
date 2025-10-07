import express from "express";
import { checkout, getAllInvoices, getInvoicebyId, getInvoicebyUserEmail } from "../controllers/invoice.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";
const router = express.Router();
router.use(verifyToken);
router.post("/checkout", checkout);
router.get("/", getAllInvoices);
router.get("/user/:email", getInvoicebyUserEmail);
router.get("/:id", getInvoicebyId);

export default router;
