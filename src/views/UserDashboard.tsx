"use client";

import { Alert, CircularProgress, Grid, Stack } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { useAuth } from "@/auth/AuthContext";
import { useI18n } from "@/i18n/LocaleContext";
import { APP_ROUTES } from "@/constants";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { money } from "@/admin/formatters";
import { useUserDashboard } from "@/hooks/useUserDashboard";
import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import UserDashboardHero from "@/components/dashboard/UserDashboardHero";
import DashboardRecentOrders from "@/components/dashboard/DashboardRecentOrders";
import { MonthlyRevenueChart, OrderStatusChart } from "@/components/dashboard/DashboardChartLoaders";
import { DashboardContainer, DashboardPageSurface } from "@/components/dashboard/DashboardStyles";
import { deliveredBookCount, deliveredRevenue } from "@/utils/dashboardAnalytics";

export default function UserDashboard() {
  const { user } = useAuth();
  const { t, locale } = useI18n();
  const { orders, loading, failed } = useUserDashboard(user?.id);

  const onTheWay = orders.filter(
    (order) => order.status === ORDER_STATUS.pending || order.status === ORDER_STATUS.shipped,
  ).length;
  const stats = [
    { label: t("Orders placed"), value: String(orders.length), icon: <ReceiptLongOutlinedIcon /> },
    { label: t("Completed spending"), value: money(deliveredRevenue(orders)), icon: <PaymentsOutlinedIcon /> },
    { label: t("Books purchased"), value: String(deliveredBookCount(orders)), icon: <MenuBookOutlinedIcon /> },
    { label: t("Orders on the way"), value: String(onTheWay), icon: <LocalShippingOutlinedIcon /> },
  ];

  return (
    <DashboardPageSurface>
      <DashboardContainer maxWidth="xl">
        <Stack spacing={{ xs: 3, md: 4 }}>
          <UserDashboardHero firstName={user?.firstName} />
          {loading && (
            <Stack sx={{ alignItems: "center", py: 7 }}>
              <CircularProgress aria-label={t("Loading dashboard")} />
            </Stack>
          )}
          {failed && <Alert severity="error">{t("Could not load your dashboard. Please try again.")}</Alert>}
          {!loading && !failed && (
            <>
              <Grid container spacing={2.5}>
                {stats.map((stat) => (
                  <Grid key={stat.label} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <DashboardStatCard {...stat} href={APP_ROUTES.myOrders} />
                  </Grid>
                ))}
              </Grid>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, lg: 7 }} sx={{ minWidth: 0 }}>
                  <MonthlyRevenueChart orders={orders} locale={locale} title={t("Your spending")}
                    description={t("Completed purchases over the past six months.")}
                    emptyMessage={t("No completed purchases in this period.")}
                    seriesLabel={t("Completed spending")} variant="bar" />
                </Grid>
                <Grid size={{ xs: 12, lg: 5 }} sx={{ minWidth: 0 }}>
                  <OrderStatusChart orders={orders} locale={locale} title={t("Your order statuses")}
                    description={t("How your orders are progressing.")}
                    emptyMessage={t("No orders to analyze yet.")} translate={t} />
                </Grid>
              </Grid>
              <DashboardRecentOrders orders={orders} />
            </>
          )}
        </Stack>
      </DashboardContainer>
    </DashboardPageSurface>
  );
}
