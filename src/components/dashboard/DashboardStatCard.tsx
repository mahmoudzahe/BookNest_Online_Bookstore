"use client";

import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";
import RouterLink from "@/components/NextLink";
import { StatCardIcon, StatCardSurface, StatCardValue } from "./DashboardStyles";

type DashboardStatCardProps = {
  label: string;
  value: string;
  icon: ReactNode;
  href: string;
  note?: string;
};

export default function DashboardStatCard({ label, value, icon, href, note }: DashboardStatCardProps) {
  return (
    <StatCardSurface component={RouterLink} href={href} variant="outlined">
      <Stack spacing={2}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700 }}>
            {label}
          </Typography>
          <StatCardIcon direction="row">{icon}</StatCardIcon>
        </Stack>
        <Stack>
          <StatCardValue variant="h4" sx={{ fontWeight: 800 }}>{value}</StatCardValue>
          {note && <Typography variant="caption" color="text.secondary">{note}</Typography>}
        </Stack>
      </Stack>
    </StatCardSurface>
  );
}
