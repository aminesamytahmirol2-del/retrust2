import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { mockUsers } from "../models/mockUsers";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = mockUsers.find(u => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "2h" });

  return res.json({ token, role: user.role });
};
