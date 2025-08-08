import { Request, Response } from "express";
import { ReturnRequest } from "../types/ReturnRequest";
import { getAllReturns, saveReturn } from "../models/return.model";

export const createReturn = (req: Request, res: Response) => {
  const { orderId, reason, customerId, description, sellerId } = req.body as ReturnRequest;

  if (!orderId || !reason || !customerId || !description || !sellerId) {
    return res.status(400).json({ message: "Missing required fields" });
  }


  const newReturn: ReturnRequest = {
    orderId,
    reason,
    customerId,
    description,
    sellerId,
  };

  const savedReturn = saveReturn(newReturn);

  return res.status(201).json({
    message: "Return request created successfully",
    data: savedReturn,
  });
};

export const getReturns = (req: Request, res: Response) => {
  const returns = getAllReturns();
  return res.status(200).json({
    message: "Returns fetched successfully",
    data: returns,
  });
};
