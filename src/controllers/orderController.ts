import { Request, Response } from "express";
import { Order, orders } from "../models/orderModel";
import { v4 as uuidv4 } from "uuid";

export const createOrder = (req: Request, res: Response) => {
  const { customerName, items } = req.body;

  const newOrder: Order = {
    id: uuidv4(),
    customerName,
    items,
    status: "pending",
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
};

export const getOrderById = (req: Request, res: Response) => {
  const { id } = req.params;
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return res.status(404).json({ message: "Commande non trouvée" });
  }

  res.json(order);
};
