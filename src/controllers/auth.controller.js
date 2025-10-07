import prisma from "../config/prisma.config.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { successResponse, errorResponse } from "../utils/response.js";
import cookieOptions from "../utils/cookieOptions.js";

// register
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  //   cek jika email sudah digunakan
  const existed = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  if (existed) return errorResponse(res, "Email sudah digunakan", null, 400);

  // hash password
  const hashed = await bcrypt.hash(password, 10);

  // simpan user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
    },
  });

  return successResponse(
    res,
    "Register berhasil",
    {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    201
  );
};

// login
export const login = async (req, res) => {
  const { email, password } = req.body;

  // cek jika email terdaftar
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  if (!user) return errorResponse(res, "Email tidak terdaftar", null, 404);

  // cek password
  const match = await bcrypt.compare(password, user.password);
  if (!match) return errorResponse(res, "Password salah", null, 400);

  // buat token
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  // simpan token di cookie
  res.cookie("token", token, cookieOptions(req));

  return successResponse(res, "Login berhasil", {
    userId: user.id,
    email: user.email,
    token: token,
  });
};

// logout
export const logout = async (req, res) => {
  res.clearCookie("token", { ...cookieOptions(req), maxAge: undefined });
  return successResponse(res, "Logout berhasil");
};
