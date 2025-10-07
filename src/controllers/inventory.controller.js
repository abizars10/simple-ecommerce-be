import prisma from "../config/prisma.config.js";
import { successResponse, errorResponse } from "../utils/response.js";

// getInventories
export const getInventories = async (req, res) => {
  const inventories = await prisma.inventory.findMany();
  return successResponse(res, "Get Inventory Successfully", inventories);
};
// getInventory
export const getInventory = async (req, res) => {
  const { id } = req.params;
  const inventory = await prisma.inventory.findUnique({
    where: { id },
  });
  if (!inventory) {
    return errorResponse(res, "Inventory Not Found", 404);
  } else {
    return successResponse(res, "Get Inventory Successfully", inventory);
  }
};
// createInventory
export const createInventory = async (req, res) => {
  const { name, description } = req.body;
  if (!name?.trim() || !description?.trim()) return errorResponse(res, "Name and Description are required", null, 401);

  const inventory = await prisma.inventory.create({
    data: { name, description },
  });
  return successResponse(res, "Inventory Created Successfully", inventory);
};
// updateInventory
export const updateInventory = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  if (!name?.trim() || !description?.trim()) return errorResponse(res, "Name and Description are required", null, 401);

  const inventory = await prisma.inventory.update({
    where: { id },
    data: { name, description },
  });
  return successResponse(res, "Inventory Updated Successfully", inventory);
};
// deleteInventory
export const deleteInventory = async (req, res) => {
  const { id } = req.params;

  const inventory = await prisma.inventory.delete({
    where: { id },
  });
  return successResponse(res, "Inventory Deleted Successfully", inventory);
};
