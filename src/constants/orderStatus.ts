import type { Order } from "@/types/order";

export type OrderStatus = Order["status"];

export const ORDER_STATUS = {
  pending: "pending",
  shipped: "shipped",
  delivered: "delivered",
  cancelled: "cancelled",
} as const satisfies { [Status in OrderStatus]: Status };

export const ORDER_STATUSES = Object.values(ORDER_STATUS);
