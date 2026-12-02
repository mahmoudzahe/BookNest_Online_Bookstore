"use client";

import { Chip, type ChipProps } from "@mui/material";
import { getContrastRatio, styled } from "@mui/material/styles";
import type { OrderStatus } from "@/constants/orderStatus";
import { useI18n } from "@/i18n/LocaleContext";

const StatusChip = styled(Chip, {
  shouldForwardProp: (prop) =>
    prop !== "orderStatus" && prop !== "theme" && prop !== "ownerState" &&
    prop !== "sx" && prop !== "as",
})<{ orderStatus: OrderStatus }>(({ theme, orderStatus }) => {
  const backgroundColor = theme.dashboard.statusColors[orderStatus];
  const { black, white } = theme.palette.common;
  return {
    backgroundColor,
    color: getContrastRatio(backgroundColor, white) >= getContrastRatio(backgroundColor, black)
      ? white
      : black,
    fontWeight: theme.typography.fontWeightMedium,
  };
});

type OrderStatusChipProps = Omit<ChipProps, "label" | "color" | "variant"> & {
  status: OrderStatus;
};

export default function OrderStatusChip({ status, ...props }: OrderStatusChipProps) {
  const { t } = useI18n();
  return <StatusChip {...props} orderStatus={status} label={t(status)} variant="filled" />;
}
