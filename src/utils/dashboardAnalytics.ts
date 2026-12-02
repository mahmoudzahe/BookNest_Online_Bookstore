import type { Order } from "@/types/order";
import type { Locale } from "@/i18n/translation";
import { ORDER_STATUS, type OrderStatus } from "@/constants/orderStatus";

export const DASHBOARD_MONTHS = 6;

export { ORDER_STATUSES } from "@/constants/orderStatus";
export type { OrderStatus } from "@/constants/orderStatus";

export type MonthlyRevenue = {
  key: string;
  label: string;
  revenue: number;
};

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function deliveredRevenue(orders: readonly Order[]): number {
  return orders
    .filter((order) => order.status === ORDER_STATUS.delivered)
    .reduce((sum, order) => sum + order.total, 0);
}

export function orderStatusCounts(orders: readonly Order[]): Record<OrderStatus, number> {
  const counts: Record<OrderStatus, number> = {
    pending: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  for (const order of orders) {
    counts[order.status] += 1;
  }

  return counts;
}

export function orderBookCount(order: Order): number {
  return order.items.reduce((count, item) => count + item.quantity, 0);
}

export function deliveredBookCount(orders: readonly Order[]): number {
  return orders
    .filter((order) => order.status === ORDER_STATUS.delivered)
    .reduce((total, order) => total + orderBookCount(order), 0);
}

export function monthlyDeliveredRevenue(
  orders: readonly Order[],
  locale: Locale,
  today: Date = new Date(),
): MonthlyRevenue[] {
  const monthFormatter = new Intl.DateTimeFormat(locale, { month: "short" });
  const months = Array.from({ length: DASHBOARD_MONTHS }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - (DASHBOARD_MONTHS - index - 1), 1);
    return { key: monthKey(date), label: monthFormatter.format(date), revenue: 0 };
  });

  const byMonth = new Map(months.map((month) => [month.key, month]));

  for (const order of orders) {
    if (order.status !== ORDER_STATUS.delivered) continue;
    const date = new Date(order.createdAt);
    if (Number.isNaN(date.getTime())) continue;
    const month = byMonth.get(monthKey(date));
    if (month) month.revenue += order.total;
  }

  return months;
}

export function orderDate(date: string, locale: Locale): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(parsed);
}
