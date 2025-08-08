import { OrderStatus } from "../types/OrderStatus";

export const deliveries = [
  {
    id: "1",
    clientName: "Alice",
    address: "123 Rue A",
    status: OrderStatus.PENDING,
    livreurId: "1",
    date: "2025-08-07",
    sellerId: "S1",
  },
  {
    id: "2",
    clientName: "Bob",
    address: "456 Rue B",
    status: OrderStatus.DELIVERED,
    livreurId: "2",
    date: "2025-08-06",
    sellerId: "S1",
  },
  {
    id: "3",
    clientName: "Charlie",
    address: "789 Rue C",
    status: OrderStatus.REFUSED,
    livreurId: "2",
    date: "2025-08-05",
    sellerId: "S1",
  },
];
