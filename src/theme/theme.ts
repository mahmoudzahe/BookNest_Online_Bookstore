import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";
import { createComponentOverrides } from "./componentOverrides";
import { createDashboardTokens } from "./dashboardTokens";
import { arSD as arGrid } from "@mui/x-data-grid/locales";
import { arSD as arMaterial } from "@mui/material/locale";
import type { Locale } from "@/i18n/translation";
import { ARABIC_LOCALE, ENGLISH_LOCALE, LTR_DIRECTION, RTL_DIRECTION } from "@/i18n/localeConstants";

export function makeTheme(mode: PaletteMode, locale: Locale = ENGLISH_LOCALE) {
  return createTheme(
    {
      direction: locale === ARABIC_LOCALE ? RTL_DIRECTION : LTR_DIRECTION,
      palette: {
        mode,
        primary: { main: mode === "dark" ? "#81c8d6" : "#20566a" },
        background: {
          default: mode === "dark" ? "#111a20" : "#f7f9fa",
          paper: mode === "dark" ? "#1c2931" : "#ffffff",
        },
      },
      typography: {
        fontFamily: locale === ARABIC_LOCALE ? "Tahoma, Arial, sans-serif" : "Arial, sans-serif",
        button: { textTransform: "none" },
      },
      shape: { borderRadius: 10 },
      dashboard: createDashboardTokens(mode),
      components: createComponentOverrides(mode),
    },
    ...(locale === ARABIC_LOCALE ? [arMaterial, arGrid] : []),
  );
}
