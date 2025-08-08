import express from "express";
import { authenticateToken } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";
import { deliveries } from "../models/mockDeliveries";
import { OrderStatus } from "../types/OrderStatus";


const router = express.Router();

// Route de test protégée
router.get(
  "/protected",
  authenticateToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.json({ message: "Bienvenue admin !" });
  }
);

// ✅ Route réelle - Voir tous les colis
router.get(
  "/deliveries",
  authenticateToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    let filtered = deliveries;

    const { status, livreurId, date } = req.query;

    // Filtrage par statut
    if (status && typeof status === "string") {
      filtered = filtered.filter((d) => d.status === status);
    }

    // Filtrage par livreur
    if (livreurId && typeof livreurId === "string") {
      filtered = filtered.filter((d) => d.livreurId === livreurId);
    }

    // Filtrage par date (format YYYY-MM-DD)
    if (date && typeof date === "string") {
      filtered = filtered.filter((d) => {
        const deliveryDate = new Date(d.date).toISOString().split("T")[0];
        return deliveryDate === date;
      });
    }

    res.json(filtered);
  }
);

router.get(
  "/delivery-stats",
  authenticateToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    const stats = deliveries.reduce(
      (acc, delivery) => {
        acc[delivery.status] = (acc[delivery.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    res.json(stats);
  }
);

// Admin: modification du statut d'un colis
router.patch(
  "/deliveries/:id/status",
  authenticateToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const delivery = deliveries.find((d) => d.id === id);
    if (!delivery) {
      return res.status(404).json({ message: "Colis introuvable" });
    }

    if (!Object.values(OrderStatus).includes(status)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    delivery.status = status;
    res.json({ message: `Statut mis à jour à ${status}` });
  }
);


router.get(
  "/deliveries/:id",
  authenticateToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    const { id } = req.params;
    const delivery = deliveries.find((d) => d.id === id);

    if (!delivery) {
      return res.status(404).json({ message: "Colis introuvable" });
    }

    res.json(delivery);
  }
);

export default router;
