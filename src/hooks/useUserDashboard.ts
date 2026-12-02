import { useEffect, useState } from "react";
import { getUserOrders } from "@/services/ordersApi";
import type { Order } from "@/types/order";

const EMPTY_ORDERS: Order[] = [];

type DashboardResult = {
  userId: string;
  orders: Order[];
  failed: boolean;
};

export function useUserDashboard(userId: string | undefined) {
  const [result, setResult] = useState<DashboardResult | null>(null);

  useEffect(() => {
    if (!userId) return;
    let active = true;

    getUserOrders(userId)
      .then((orders) => {
        if (active) setResult({ userId, orders, failed: false });
      })
      .catch(() => {
        if (active) setResult({ userId, orders: [], failed: true });
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const current = result?.userId === userId ? result : null;

  return {
    orders: current?.orders ?? EMPTY_ORDERS,
    loading: Boolean(userId) && !current,
    failed: current?.failed ?? false,
  };
}
