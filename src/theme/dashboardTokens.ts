import type { PaletteMode } from "@mui/material";
import type { OrderStatus } from "@/constants/orderStatus";

export type DashboardTokens = {
  statusColors: Record<OrderStatus, string>;
  revenueColor: string;
  hero: {
    background: string;
    text: string;
    overline: string;
    description: string;
    avatarBackground: string;
    decorationBackground: string;
    exploreText: string;
    exploreHover: string;
    profileBorder: string;
    profileHover: string;
  };
};

declare module "@mui/material/styles" {
  interface Theme {
    dashboard: DashboardTokens;
  }

  interface ThemeOptions {
    dashboard?: DashboardTokens;
  }
}

export function createDashboardTokens(mode: PaletteMode): DashboardTokens {
  const dark = mode === "dark";

  return {
    statusColors: dark
      ? {
          pending: "#F1C21B",
          shipped: "#78A9FF",
          delivered: "#3DDBD9",
          cancelled: "#A8A8A8",
        }
      : {
          pending: "#8E6A00",
          shipped: "#0043CE",
          delivered: "#007D79",
          cancelled: "#6F6F6F",
        },
    revenueColor: dark ? "#72CAD0" : "#217C89",
    hero: {
      background:
        "linear-gradient(110deg, #173E50 0%, #235F70 55%, #307C86 100%)",
      text: "#ffffff",
      overline: "#CEEDF1",
      description: "#D5EAF0",
      avatarBackground: "rgba(255,255,255,0.18)",
      decorationBackground: "rgba(255,255,255,0.065)",
      exploreText: "#1A5361",
      exploreHover: "#E8F3F5",
      profileBorder: "rgba(255,255,255,0.55)",
      profileHover: "rgba(255,255,255,0.12)",
    },
  };
}
