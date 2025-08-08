import { ReturnStatus } from "../types/ReturnStatus";

export const returns = [
  {
    id: "1",
    deliveryId: "2",
    productName: "Chaussures Nike Air",
    reason: "Taille incorrecte",
    status: ReturnStatus.PENDING,
    requestDate: "2025-08-07",
    sellerId: "S1",
  },
  {
    id: "2",
    deliveryId: "3",
    productName: "Casque Bluetooth",
    reason: "Défectueux",
    status: ReturnStatus.APPROVED,
    requestDate: "2025-08-06",
    sellerId: "S2",
  },
  {
    id: "3",
    deliveryId: "1",
    productName: "Montre Connectée",
    reason: "Refus du client",
    status: ReturnStatus.REFUSED,
    requestDate: "2025-08-05",
    sellerId: "S2",
  },
];
