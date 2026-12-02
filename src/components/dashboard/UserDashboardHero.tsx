"use client";

import { Stack } from "@mui/material";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import RouterLink from "@/components/NextLink";
import { APP_ROUTES } from "@/constants";
import { useI18n } from "@/i18n/LocaleContext";
import { HeroAvatar, HeroBanner, HeroContent, HeroDescription, HeroExploreButton, HeroOverline, HeroProfileButton, HeroTitle } from "./DashboardStyles";

export default function UserDashboardHero({ firstName }: { firstName?: string }) {
  const { t } = useI18n();
  const name = firstName || t("reader");

  return (
    <HeroBanner>
      <HeroContent direction={{ xs: "column", md: "row" }} sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", md: "center" }, gap: 3 }}>
        <Stack spacing={1.25} sx={{ maxWidth: 610 }}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <HeroAvatar>{name.charAt(0).toUpperCase()}</HeroAvatar>
            <HeroOverline variant="overline" sx={{ fontWeight: 800 }}>{t("My Dashboard")}</HeroOverline>
          </Stack>
          <HeroTitle variant="h4" component="h1" sx={{ fontWeight: 800 }}>
            {t("Welcome back, {name}!", { name })}
          </HeroTitle>
          <HeroDescription variant="body1">{t("Your orders, favorite reads and spending at a glance.")}</HeroDescription>
        </Stack>
        <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1.25 }}>
          <HeroExploreButton component={RouterLink} href={APP_ROUTES.books} variant="contained" startIcon={<AutoStoriesOutlinedIcon />}>
            {t("Explore books")}
          </HeroExploreButton>
          <HeroProfileButton component={RouterLink} href={APP_ROUTES.profile} variant="outlined">
            {t("My Profile")}
          </HeroProfileButton>
        </Stack>
      </HeroContent>
    </HeroBanner>
  );
}
