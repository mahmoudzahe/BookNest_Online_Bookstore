"use client";

import dynamic from "next/dynamic";

export const MonthlyRevenueChart = dynamic(
  () => import("./DashboardCharts").then((module) => module.MonthlyRevenueChart),
  { ssr: false },
);

export const OrderStatusChart = dynamic(
  () => import("./DashboardCharts").then((module) => module.OrderStatusChart),
  { ssr: false },
);
