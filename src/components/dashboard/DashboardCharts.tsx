"use client";

import type { ReactNode } from "react";
import { Divider, Grid, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { BarChart } from "@mui/x-charts/BarChart";
import { LineChart } from "@mui/x-charts/LineChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import QueryStatsOutlinedIcon from "@mui/icons-material/QueryStatsOutlined";
import DonutLargeOutlinedIcon from "@mui/icons-material/DonutLargeOutlined";
import type { Order } from "@/types/order";
import type { Locale, Translator } from "@/i18n/translation";
import { LTR_DIRECTION } from "@/i18n/localeConstants";
import { ORDER_STATUSES } from "@/constants/orderStatus";
import { money } from "@/admin/formatters";
import { monthlyDeliveredRevenue, orderStatusCounts } from "@/utils/dashboardAnalytics";
import {
  REVENUE_CHART_HEIGHT,
  REVENUE_AXIS_WIDTH,
  REVENUE_BAR_CORNER_RADIUS,
  ORDER_STATUS_CHART_HEIGHT,
  ORDER_STATUS_CHART_INNER_RADIUS,
  ORDER_STATUS_CHART_OUTER_RADIUS,
  ORDER_STATUS_CHART_PADDING_ANGLE,
  ORDER_STATUS_CHART_CORNER_RADIUS,
} from "./chartConstants";
import { ChartEmptyIcon, ChartEmptySurface, ChartFrame, ChartPanelSurface, DonutCaption, DonutTotal, LegendList, LegendMarker, ScreenReaderText } from "./DashboardStyles";

function ChartPanel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <ChartPanelSurface variant="outlined">
      <Stack spacing={2.25}>
        <Stack spacing={0.45}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>{title}</Typography>
          <Typography variant="body2" color="text.secondary">{description}</Typography>
        </Stack>
        <Divider />
        {children}
      </Stack>
    </ChartPanelSurface>
  );
}

function ChartEmpty({ label, kind }: { label: string; kind: "revenue" | "status" }) {
  const Icon = kind === "revenue" ? QueryStatsOutlinedIcon : DonutLargeOutlinedIcon;
  return (
    <ChartEmptySurface role="status" spacing={1.5}>
      <ChartEmptyIcon direction="row"><Icon fontSize="large" /></ChartEmptyIcon>
      <Typography color="text.secondary" variant="body2">{label}</Typography>
    </ChartEmptySurface>
  );
}

type MonthlyRevenueChartProps = {
  orders: Order[];
  locale: Locale;
  title: string;
  description: string;
  emptyMessage: string;
  seriesLabel: string;
  variant: "bar" | "line";
};

export function MonthlyRevenueChart({ orders, locale, title, description, emptyMessage, seriesLabel, variant }: MonthlyRevenueChartProps) {
  const theme = useTheme();
  const data = monthlyDeliveredRevenue(orders, locale);
  const values = data.map((month) => month.revenue);
  const labels = data.map((month) => month.label);
  const hasRevenue = values.some((value) => value !== 0);
  const series = {
    id: "delivered-revenue",
    data: values,
    label: seriesLabel,
    color: theme.dashboard.revenueColor,
    valueFormatter: (value: number | null) => money(value ?? 0),
  };
  const yAxis = [{ width: REVENUE_AXIS_WIDTH, min: Math.min(0, ...values) }];

  return (
    <ChartPanel title={title} description={description}>
      {!hasRevenue ? (
        <ChartEmpty label={emptyMessage} kind="revenue" />
      ) : (
        <ChartFrame>
          {variant === "bar" ? (
            <BarChart height={REVENUE_CHART_HEIGHT} xAxis={[{ scaleType: "band", data: labels }]} yAxis={yAxis}
              series={[series]} grid={{ horizontal: true }} borderRadius={REVENUE_BAR_CORNER_RADIUS} hideLegend />
          ) : (
            <LineChart height={REVENUE_CHART_HEIGHT} xAxis={[{ scaleType: "point", data: labels }]} yAxis={yAxis}
              series={[{ ...series, curve: "linear", showMark: true }]} grid={{ horizontal: true }} hideLegend />
          )}
        </ChartFrame>
      )}
    </ChartPanel>
  );
}

function OrderTotalLabel({ value, label }: { value: string; label: string }) {
  const { left, top, width, height } = useDrawingArea();
  const x = left + width / 2;
  const y = top + height / 2;
  return (
    <g aria-hidden="true">
      <DonutTotal x={x} y={y - 8}>{value}</DonutTotal>
      <DonutCaption x={x} y={y + 17}>{label}</DonutCaption>
    </g>
  );
}

type OrderStatusChartProps = {
  orders: Order[];
  locale: Locale;
  title: string;
  description: string;
  emptyMessage: string;
  translate: Translator;
};

export function OrderStatusChart({ orders, locale, title, description, emptyMessage, translate }: OrderStatusChartProps) {
  const theme = useTheme();
  const counts = orderStatusCounts(orders);
  const total = orders.length;
  const numberFormatter = new Intl.NumberFormat(locale);
  const percentFormatter = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  const data = ORDER_STATUSES.filter((status) => counts[status] > 0).map((status) => ({
    id: status,
    value: counts[status],
    label: translate(status),
    color: theme.dashboard.statusColors[status],
  }));
  const totalText = numberFormatter.format(total);

  return (
    <ChartPanel title={title} description={description}>
      {data.length === 0 ? (
        <ChartEmpty label={emptyMessage} kind="status" />
      ) : (
        <Stack spacing={1} sx={{ alignItems: "center", minWidth: 0 }}>
          <ChartFrame>
            <PieChart height={ORDER_STATUS_CHART_HEIGHT} series={[{
              data,
              innerRadius: ORDER_STATUS_CHART_INNER_RADIUS,
              outerRadius: ORDER_STATUS_CHART_OUTER_RADIUS,
              paddingAngle: ORDER_STATUS_CHART_PADDING_ANGLE,
              cornerRadius: ORDER_STATUS_CHART_CORNER_RADIUS,
              valueFormatter: (item) => `${numberFormatter.format(item.value)} (${percentFormatter.format(item.value / total)})`,
            }]} hideLegend>
              <OrderTotalLabel value={totalText} label={translate("Total Orders")} />
            </PieChart>
          </ChartFrame>
          <ScreenReaderText>
            {translate("Total Orders")}: {totalText}
          </ScreenReaderText>
          <LegendList container spacing={1.5}>
            {data.map((entry) => (
              <Grid key={entry.id} size={6} sx={{ minWidth: 0 }}>
                <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center" }}>
                  <LegendMarker markerColor={entry.color} aria-hidden="true" />
                  <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                    <Typography variant="body2" color="text.secondary">
                      {entry.label}
                    </Typography>
                    <Typography variant="body2" color="text.primary" sx={{ fontWeight: 700 }}>
                      <bdi dir={LTR_DIRECTION}>
                        {numberFormatter.format(entry.value)} ({percentFormatter.format(entry.value / total)})
                      </bdi>
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
            ))}
          </LegendList>
        </Stack>
      )}
    </ChartPanel>
  );
}
