import { ResaleStatus } from "./ResaleStatus";

export interface Resale {
  id: string;
  productName: string;
  originalPrice: number;
  resalePrice: number;
  status: ResaleStatus;
  createdAt: string;
  sellerId: string; // ✅ ajouté
}
