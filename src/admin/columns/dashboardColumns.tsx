import { Chip } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import OrderStatusChip from "@/components/OrderStatusChip";
import type { Locale, Translator } from "@/i18n/translation";
import { LTR_DIRECTION } from "@/i18n/localeConstants";
import type { Order } from "@/types/order";
import type { Book } from "@/types/book";
import { orderDate } from "@/utils/dashboardAnalytics";
import { money } from "../formatters";

export function getDashboardOrderColumns(t: Translator, locale: Locale): GridColDef<Order>[] {
  return [
    { field: "id", headerName: t("Order"), minWidth: 140, flex: 1, renderCell: ({ row }) => <bdi dir={LTR_DIRECTION}>{`#${row.id}`}</bdi> },
    { field: "createdAt", headerName: t("Date"), minWidth: 125, flex: 1, renderCell: ({ row }) => orderDate(row.createdAt, locale) },
    { field: "status", headerName: t("Status"), minWidth: 115, flex: 1, renderCell: ({ row }) => <OrderStatusChip status={row.status} size="small" /> },
    { field: "total", headerName: t("Total"), type: "number", minWidth: 105, flex: 0.75, renderCell: ({ row }) => money(row.total) },
  ];
}

export function getDashboardStockColumns(t: Translator): GridColDef<Book>[] {
  return [
    { field: "title", headerName: t("Book"), flex: 2, minWidth: 165 },
    {
      field: "stock", headerName: t("In stock"), type: "number", flex: 1, minWidth: 90,
      renderCell: ({ row }) => <Chip label={row.stock} size="small" color={row.stock === 0 ? "error" : "warning"} />,
    },
  ];
}
