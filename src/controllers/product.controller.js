import prisma from "../config/prisma.config.js";
import fs from "fs";
import path from "path";
import { successResponse, errorResponse } from "../utils/response.js";

// Helper: clean image URL
const cleanImageURL = (base, imagePath) => {
  return base.replace(/\/$/, "") + "/" + imagePath.replace(/^\//, "");
};

// getAllProducts
export const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { inventory: true }, // Join ke tabel Inventory
    });
    const base = `${req.protocol}://${req.get("host")}`;
    const productsWithFullImageURL = products.map((product) => ({
      ...product,
      image: product.image ? cleanImageURL(base, product.image) : null,
    }));
    return successResponse(res, "Get All Products Successfully", productsWithFullImageURL);
  } catch (error) {
    return errorResponse(res, "Get Product Failed", { error: error.message }, 500);
  }
};
// getProductByInventoryId
export const getProductByInventoryId = async (req, res) => {
  try {
    const { id } = req.params; // Ambil ID dari parameter URL
    const product = await prisma.product.findMany({
      where: { inventoryId: id },
    });

    // cek if exists
    if (!product || product.length === 0) {
      return errorResponse(res, "Product Not Found", null, 404);
    }
    const base = `${req.protocol}://${req.get("host")}`;
    const productsWithFullImageURL = product.map((p) => ({
      ...p,
      image: p.image ? cleanImageURL(base, p.image) : null,
    }));
    return successResponse(res, "Get products by Inventory Id Successfully", productsWithFullImageURL);
  } catch (error) {
    return errorResponse(res, "Get Product by Inventory Id Failed", { error: error.message }, 500);
  }
};
// getProductById
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params; // Ambil ID dari parameter URL
    const product = await prisma.product.findUnique({
      where: { id },
    });

    // cek if exists
    if (!product) {
      return errorResponse(res, "Product Not Found", null, 404);
    }
    const base = `${req.protocol}://${req.get("host")}`;
    const productsWithFullImageURL = {
      ...product,
      image: product.image ? cleanImageURL(base, product.image) : null,
    };
    return successResponse(res, "Get products by Id Successfully", productsWithFullImageURL);
  } catch (error) {
    return errorResponse(res, "Get Product by Id Failed", { error: error.message }, 500);
  }
};
// createProduct
export const createProduct = async (req, res) => {
  try {
    const { name, price, stock, description, inventoryId } = req.body;
    const image = req.file ? `uploads/${req.file.filename}` : null;

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price), // 100.000
        stock: parseInt(stock), // merubah string ke integer
        description,
        image,
        inventoryId,
      },
    });

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    return successResponse(res, "Created Product Successfully", {
      ...product,
      image: product.image ? cleanImageURL(baseUrl, product.image) : null,
    });
  } catch (error) {
    return errorResponse(res, "Created Product Failed", { error: error.message }, 500);
  }
};
// updateProduct
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, stock, description, inventoryId } = req.body;
    const image = req.file ? `uploads/${req.file.filename}` : undefined;

    // cari product lama
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      return errorResponse(res, "Product Not Found", null, 404);
    }

    // jika ada gambar lama, hapus file gambarnya
    if (image && product.image) {
      const oldImagePath = path.join(
        process.cwd(), // ganti __dirname dengan process.cwd()
        "uploads",
        path.basename(product.image)
      );
      fs.unlink(oldImagePath, (err) => {
        if (err) {
          console.warn("Failed to delete old image:", oldImagePath);
        } else {
          console.log("Old image deleted:", oldImagePath);
        }
      });
    }

    const upddatedData = {
      name,
      price: price ? parseFloat(price) : undefined,
      stock: stock ? parseInt(stock) : undefined,
      description,
      inventoryId,
    };
    if (image) upddatedData.image = image;

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: upddatedData,
    });

    // URL Dinamis
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    return successResponse(res, "Updated Product Successfully", {
      ...updatedProduct,
      image: updatedProduct.image ? `${baseUrl}${updatedProduct.image}` : null,
    });
  } catch (error) {
    return errorResponse(res, "Updated Product Failed", { error: error.message }, 500);
  }
};
// deleteProduct
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // cari product lama
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      return errorResponse(res, "Product Not Found", null, 404);
    }

    // jika ada gambar lama, hapus file gambarnya
    if (product.image) {
      const oldImagePath = path.join(
        process.cwd(), // ganti __dirname dengan process.cwd()
        "uploads",
        path.basename(product.image)
      );
      fs.unlink(oldImagePath, (err) => {
        if (err) {
          console.warn("Failed to delete old image:", oldImagePath);
        } else {
          console.log("Old image deleted:", oldImagePath);
        }
      });
    }

    await prisma.product.delete({
      where: { id },
    });
    return successResponse(res, "Deleted Product Successfully", null);
  } catch (error) {
    return errorResponse(res, "Updated Product Failed", { error: error.message }, 500);
  }
};
