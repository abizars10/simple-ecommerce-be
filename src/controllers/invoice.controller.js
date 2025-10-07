import prisma from "../config/prisma.config.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const checkout = async (req, res) => {
  const { email, name, phone, date } = req.body;

  // get cart current user logged in
  const carts = await prisma.cart.findMany({
    where: { userId: req.user.userId },
    include: { product: true },
  });

  if (carts.length === 0) {
    return errorResponse(res, "Cart is empty", null, 400);
  }

  const items = carts.map((c) => `${c.product.name} x ${c.quantity}`).join(", ");
  const total = carts.reduce((sum, item) => sum + item.total, 0);

  const invoice = await prisma.invoice.create({
    data: {
      email,
      name,
      phone,
      date: new Date(date),
      items,
      total,
      userId: req.user.id,
    },
  });

  // clear cart
  await prisma.cart.deleteMany({
    where: { userId: req.user.userId },
  });
  return successResponse(res, "Checkout successful", invoice);
};

// getAllInvoices
export const getAllInvoices = async (req, res) => {
  try {
    const invoices = await prisma.invoice.findMany();
    return successResponse(res, "Invoices fetched successfully", invoices, 200);
  } catch (error) {
    return errorResponse(res, "Internal Server Error", error.message, 500);
  }
};

// getInvoicebyId
export const getInvoicebyId = async (req, res) => {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: req.params.id },
    });
    if (!invoice) {
      return errorResponse(res, "Invoice not found", null, 404);
    }
    return successResponse(res, "Invoice fetched successfully", invoice, 200);
  } catch (error) {
    return errorResponse(res, "Internal Server Error", error.message, 500);
  }
};

// getInvoicebyUserEmail
export const getInvoicebyUserEmail = async (req, res) => {
  try {
    const invoices = await prisma.invoice.findMany({
      where: { email: req.params.email },
    });
    return successResponse(res, "Invoices fetched successfully", invoices, 200);
  } catch (error) {
    return errorResponse(res, "Internal Server Error", error.message, 500);
  }
};
