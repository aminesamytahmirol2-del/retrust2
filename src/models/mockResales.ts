import { ResaleStatus } from "../types/ResaleStatus";

export const resales = [
  {
    id: "1",
    productName: "Chaussures Nike Air",
    originalPrice: 120,
    resalePrice: 90,
    status: ResaleStatus.ACTIVE,
    createdAt: "2025-08-07",
    sellerId: "S1",
  },
  {
    id: "2",
    productName: "Casque Bluetooth",
    originalPrice: 80,
    resalePrice: 60,
    status: ResaleStatus.SOLD,
    createdAt: "2025-08-06",
    sellerId: "S2",
  },
];
