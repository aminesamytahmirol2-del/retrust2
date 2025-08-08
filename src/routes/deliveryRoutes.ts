import express, { Request, Response } from "express";
import { authenticateToken } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";
import { deliveries } from "../models/mockDeliveries";
import { OrderStatus } from "../types/OrderStatus";

const router = express.Router();

// Statuts autorisés pour les livreurs
const allowedStatusesForDelivery = ["DELIVERED", "REFUSED"];

// ✅ Modifier le statut d’un colis (livreur uniquement)
router.patch(
  "/:id/status",
  authenticateToken,
  authorizeRoles("DELIVERY"),
  (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const delivery = deliveries.find((d) => d.id === id);
    if (!delivery) {
      return res.status(404).json({ message: "Colis introuvable" });
    }

    // Vérifie que le colis appartient bien au livreur connecté
    if (req.user?.role === "DELIVERY" && delivery.livreurId !== req.user.id) {
      return res.status(403).json({ message: "Vous ne pouvez pas modifier ce colis" });
    }

    // Vérifie que le statut est valide
    if (!Object.values(OrderStatus).includes(status)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    // Vérifie que le rôle DELIVERY ne peut que mettre DELIVERED ou REFUSED
    if (req.user?.role === "DELIVERY" && !allowedStatusesForDelivery.includes(status)) {
      return res.status(403).json({ message: "Statut non autorisé pour ce rôle" });
    }

    delivery.status = status;

    res.json({
      message: `Statut mis à jour: ${status}`,
      delivery,
    });
  }
);

// ✅ Voir ses propres colis assignés
router.get(
  "/mine",
  authenticateToken,
  authorizeRoles("DELIVERY"),
  (req, res) => {
    const livreurId = req.user!.id;

    const assignedDeliveries = deliveries.filter(
      (d) => d.livreurId === livreurId
    );

    res.json(assignedDeliveries);
  }
);

export default router;
