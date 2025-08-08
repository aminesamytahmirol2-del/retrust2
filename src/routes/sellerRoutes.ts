import express, { Request, Response } from "express";
import { authenticateToken } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";
import { deliveries } from "../models/mockDeliveries";
import { returns } from "../models/mockReturns";
import { resales } from "../models/mockResales";
import { OrderStatus } from "../types/OrderStatus";
import { ReturnStatus } from "../types/ReturnStatus";
import { ResaleStatus } from "../types/ResaleStatus";

const router = express.Router();

// Middleware commun : SELLER uniquement
router.use(authenticateToken, authorizeRoles("SELLER"));

/**
 * 📦 Récupérer toutes les livraisons associées au vendeur connecté
 */
router.get("/deliveries", (req: Request, res: Response) => {
  const sellerId = req.user!.id;
  const sellerDeliveries = deliveries.filter((d) => d.sellerId === sellerId);

  res.json(sellerDeliveries);
});

/**
 * 🔄 Récupérer tous les retours associés au vendeur connecté
 */
router.get("/returns", (req: Request, res: Response) => {
  const sellerId = req.user!.id;
  const sellerReturns = returns.filter((r) => r.sellerId === sellerId);

  res.json(sellerReturns);
});

/**
 * ♻️ Récupérer toutes les reventes associées au vendeur connecté
 */
router.get("/resales", (req: Request, res: Response) => {
  const sellerId = req.user!.id;
  const sellerResales = resales.filter((r) => r.sellerId === sellerId);

  res.json(sellerResales);
});

/**
 * ✅ Valider un retour (changer le statut)
 */
router.patch("/returns/:id/status", (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!Object.values(ReturnStatus).includes(status)) {
    return res.status(400).json({ message: "Statut de retour invalide" });
  }

  const returnItem = returns.find((r) => r.id === id);
  if (!returnItem) {
    return res.status(404).json({ message: "Retour introuvable" });
  }

  returnItem.status = status;
  res.json({ message: `Statut du retour mis à jour: ${status}` });
});

/**
 * ✅ Mettre à jour le statut d'une revente
 */
router.patch("/resales/:id/status", (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!Object.values(ResaleStatus).includes(status)) {
    return res.status(400).json({ message: "Statut de revente invalide" });
  }

  const resaleItem = resales.find((r) => r.id === id);
  if (!resaleItem) {
    return res.status(404).json({ message: "Revente introuvable" });
  }

  resaleItem.status = status;
  res.json({ message: `Statut de la revente mis à jour: ${status}` });
});

export default router;
