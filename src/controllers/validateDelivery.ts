// src/controllers/validateDelivery.ts

import { Request, Response } from "express";

export const validateDelivery = (req: Request, res: Response) => {
  const { orderId, customerId, deliveryCode, sellerId } = req.body;

  if (!orderId || !customerId || !deliveryCode) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  // Simule une validation du code de livraison
  const isCodeValid = deliveryCode === "123456"; // à remplacer par une vraie vérif plus tard

  if (!isCodeValid) {
    return res.status(401).json({ message: "Invalid delivery code" });
  }

  return res.status(200).json({
    message: "Delivery validated successfully",
    data: {
      orderId,
      customerId,
      deliveryDate: new Date().toISOString(),
      sellerId,
    },
  });
};
