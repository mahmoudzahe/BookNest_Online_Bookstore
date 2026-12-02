"use client";

import { Button, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import RouterLink from "@/components/NextLink";
import OrderStatusChip from "@/components/OrderStatusChip";
import { APP_ROUTES, USER_DASHBOARD_RECENT_ORDERS_LIMIT } from "@/constants";
import { useI18n } from "@/i18n/LocaleContext";
import { LTR_DIRECTION, RTL_DIRECTION } from "@/i18n/localeConstants";
import { money } from "@/admin/formatters";
import { orderBookCount, orderDate } from "@/utils/dashboardAnalytics";
import type { Order } from "@/types/order";
import { EmptyOrdersIcon, RecentOrderRow, RecentOrdersPanel } from "./DashboardStyles";

export default function DashboardRecentOrders({ orders }: { orders: Order[] }) {
  const { t, locale, direction } = useI18n();
  const ArrowIcon = direction === RTL_DIRECTION ? ArrowBackRoundedIcon : ArrowForwardRoundedIcon;

  return (
    <RecentOrdersPanel variant="outlined">
      <Stack spacing={2.5}>
        <Stack direction={{ xs: "column", sm: "row" }} sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", gap: 1.5 }}>
          <Stack>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>{t("Latest orders")}</Typography>
            <Typography color="text.secondary" variant="body2">{t("Your most recent purchases and their progress.")}</Typography>
          </Stack>
          <Button component={RouterLink} href={APP_ROUTES.myOrders} endIcon={<ArrowIcon />} sx={{ alignSelf: "flex-start" }}>
            {t("View all orders")}
          </Button>
        </Stack>
        {orders.length === 0 ? (
          <Stack spacing={1.25} sx={{ alignItems: "center", textAlign: "center", py: { xs: 4, sm: 6 } }}>
            <EmptyOrdersIcon><AutoStoriesOutlinedIcon /></EmptyOrdersIcon>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>{t("You haven't placed an order yet.")}</Typography>
            <Typography color="text.secondary" variant="body2">{t("Discover a new favorite book to get started.")}</Typography>
            <Button component={RouterLink} href={APP_ROUTES.books} variant="contained">{t("Explore books")}</Button>
          </Stack>
        ) : (
          <Stack spacing={1.5}>
            {orders.slice(0, USER_DASHBOARD_RECENT_ORDERS_LIMIT).map((order) => (
              <RecentOrderRow key={order.id} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "space-between", alignItems: { sm: "center" }, gap: 1.75 }}>
                <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                  <Typography variant="body1" sx={{ fontWeight: 800, overflowWrap: "anywhere" }}>
                    {t("Order")}{" "}<bdi dir={LTR_DIRECTION}>{`#${order.id}`}</bdi>
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {orderDate(order.createdAt, locale)}{" \u2022 "}{t("Books: {count}", { count: orderBookCount(order) })}
                  </Typography>
                </Stack>
                <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", alignItems: "center", gap: { xs: 1.5, sm: 2.5 } }}>
                  <OrderStatusChip status={order.status} size="small" />
                  <Typography variant="body1" sx={{ fontWeight: 800 }}>{money(order.total)}</Typography>
                  <Button component={RouterLink} href={`${APP_ROUTES.orderDetailsPrefix}${order.id}`} size="small">{t("View details")}</Button>
                </Stack>
              </RecentOrderRow>
            ))}
          </Stack>
        )}
      </Stack>
    </RecentOrdersPanel>
  );
}
