export interface Order {
  id: string;
  customerName: string;
  items: string[];
  status: "pending" | "shipped" | "delivered" | "returned";
}

export const orders: Order[] = [];
