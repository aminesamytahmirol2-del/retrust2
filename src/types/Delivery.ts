import { OrderStatus } from "./OrderStatus";

export interface Delivery {
  id: string;
  clientName: string;
  address: string;
  status: OrderStatus;
  livreurId: string;
  sellerId: string; // ✅ ajouté pour les routes seller
  date: string;
}
