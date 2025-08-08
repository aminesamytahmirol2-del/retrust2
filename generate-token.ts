// scripts/generateToken.ts
import jwt from "jsonwebtoken";

const userPayload = {
  id: "admin123",
  email: "admin@example.com",
  role: "ADMIN", // ou "LIVREUR"
};

const token = jwt.sign(userPayload, "dev_secret_key", { expiresIn: "1h" });

console.log("TOKEN:", token);
