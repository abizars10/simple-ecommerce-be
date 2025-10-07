import prisma from "../config/prisma.config.js";
import { successResponse, errorResponse } from "../utils/response.js";

// addToCart
export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  // Check if product exists
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });
  if (!product) {
    return errorResponse(res, "Product Not Found", null, 404);
  }
  const total = product.price * quantity;

  const cart = await prisma.cart.create({
    data: {
      productId,
      quantity,
      total,
      userId: req.user.id,
    },
  });
  return successResponse(res, "Product added to cart successfully", cart);
};
// getAllCart
export const getAllCart = async (req, res) => {
  const cartItems = await prisma.cart.findMany({
    where: { userId: req.user.userId },
    include: { product: true }, // Include related product details
  });
  return successResponse(res, "Get All Cart Items Successfully", cartItems);
};
