"use client";

import { Avatar, Box, Button, Container, Grid, Paper, Stack, Typography } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";

export const ChartPanelSurface = styled(Paper)(({ theme }) => theme.unstable_sx({
  height: "100%",
  p: { xs: 2.25, md: 3 },
  borderRadius: 3,
  minWidth: 0,
}));

export const ChartEmptySurface = styled(Stack)(({ theme }) => theme.unstable_sx({
  alignItems: "center",
  justifyContent: "center",
  minHeight: 285,
  bgcolor: alpha(theme.palette.primary.main, 0.035),
  borderRadius: 2.5,
  p: 3,
  textAlign: "center",
}));

export const ChartEmptyIcon = styled(Stack)(({ theme }) => theme.unstable_sx({
  alignItems: "center",
  justifyContent: "center",
  color: "primary.main",
  bgcolor: alpha(theme.palette.primary.main, 0.1),
  borderRadius: "50%",
  width: 58,
  height: 58,
}));

export const ChartFrame = styled(Box)({ width: "100%", minWidth: 0 });

export const LegendList = styled(Grid)(({ theme }) => ({
  width: "100%",
  maxWidth: 360,
  paddingBottom: theme.spacing(1),
}));

export const ScreenReaderText = styled("span")({
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
});

export const LegendMarker = styled("span", {
  shouldForwardProp: (prop) => prop !== "markerColor",
})<{ markerColor: string }>(({ markerColor }) => ({
  display: "inline-block",
  width: 10,
  height: 10,
  flexShrink: 0,
  borderRadius: "50%",
  backgroundColor: markerColor,
}));

export const DonutTotal = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.h5.fontSize,
  fontWeight: theme.typography.fontWeightBold,
  textAnchor: "middle",
  dominantBaseline: "central",
  pointerEvents: "none",
}));

export const DonutCaption = styled("text")(({ theme }) => ({
  fill: theme.palette.text.secondary,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.caption.fontSize,
  textAnchor: "middle",
  pointerEvents: "none",
}));

export const StatCardSurface = styled(Paper)(({ theme }) => {
  const color = theme.dashboard.revenueColor;
  const dark = theme.palette.mode === "dark";
  return theme.unstable_sx({
    display: "block",
    height: "100%",
    minHeight: 164,
    p: { xs: 2.25, sm: 2.75 },
    textDecoration: "none",
    color: "text.primary",
    borderRadius: 3,
    borderColor: alpha(color, dark ? 0.28 : 0.18),
    background: `linear-gradient(150deg, ${alpha(color, dark ? 0.16 : 0.07)} 0%, ${theme.palette.background.paper} 72%)`,
    transition: theme.transitions.create(["transform", "box-shadow"]),
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: `0 13px 30px ${alpha(theme.palette.common.black, 0.11)}`,
    },
    "&:focus-visible": {
      outline: `3px solid ${theme.palette.primary.main}`,
      outlineOffset: 3,
    },
  });
}) as typeof Paper;

export const StatCardIcon = styled(Stack)(({ theme }) => theme.unstable_sx({
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  flexShrink: 0,
  borderRadius: 2,
  color: theme.dashboard.revenueColor,
  bgcolor: alpha(theme.dashboard.revenueColor, 0.13),
}));

export const StatCardValue = styled(Typography)({
  letterSpacing: "-0.035em",
  overflowWrap: "anywhere",
});

export const AdminTablePanel = styled(Paper)(({ theme }) => theme.unstable_sx({
  p: 2,
  height: "100%",
  minWidth: 0,
}));

export const DashboardPageSurface = styled("div")(({ theme }) => ({
  minHeight: "75vh",
  backgroundColor: theme.palette.background.default,
}));

export const DashboardContainer = styled(Container)(({ theme }) => theme.unstable_sx({
  maxWidth: 1320,
  py: { xs: 3, sm: 5, md: 6 },
}));

export const RecentOrdersPanel = styled(Paper)(({ theme }) => theme.unstable_sx({
  p: { xs: 2.5, sm: 3.5 },
  borderRadius: 3,
}));

export const RecentOrderRow = styled(Stack)(({ theme }) => theme.unstable_sx({
  p: { xs: 2, sm: 2.5 },
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2.5,
  bgcolor: "background.default",
}));

export const EmptyOrdersIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  color: theme.palette.primary.main,
  "& svg": { fontSize: 46 },
}));

export const HeroBanner = styled(Box)(({ theme }) => theme.unstable_sx({
  position: "relative",
  overflow: "hidden",
  borderRadius: { xs: 3, sm: 4 },
  px: { xs: 2.75, sm: 4.5, md: 5 },
  py: { xs: 3.5, sm: 4.5 },
  color: theme.dashboard.hero.text,
  background: theme.dashboard.hero.background,
  boxShadow: `0 14px 40px ${alpha(theme.palette.common.black, 0.1)}`,
  "&::after": {
    content: '""',
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: "50%",
    top: -130,
    insetInlineEnd: -60,
    backgroundColor: theme.dashboard.hero.decorationBackground,
    pointerEvents: "none",
  },
}));

export const HeroContent = styled(Stack)({ position: "relative", zIndex: 1 });

export const HeroAvatar = styled(Avatar)(({ theme }) => ({
  width: 43,
  height: 43,
  backgroundColor: theme.dashboard.hero.avatarBackground,
  color: theme.dashboard.hero.text,
  fontWeight: theme.typography.fontWeightBold,
}));

export const HeroOverline = styled(Typography)(({ theme }) => ({
  color: theme.dashboard.hero.overline,
  letterSpacing: 1.25,
}));

export const HeroTitle = styled(Typography)(({ theme }) => theme.unstable_sx({
  fontSize: { xs: "1.7rem", sm: "2.2rem", md: "2.55rem" },
  lineHeight: 1.25,
})) as typeof Typography;

export const HeroDescription = styled(Typography)(({ theme }) => ({
  color: theme.dashboard.hero.description,
}));

export const HeroExploreButton = styled(Button)(({ theme }) => theme.unstable_sx({
  bgcolor: theme.dashboard.hero.text,
  color: theme.dashboard.hero.exploreText,
  px: 2.25,
  fontWeight: theme.typography.fontWeightBold,
  "&:hover": { bgcolor: theme.dashboard.hero.exploreHover },
})) as typeof Button;

export const HeroProfileButton = styled(Button)(({ theme }) => theme.unstable_sx({
  borderColor: theme.dashboard.hero.profileBorder,
  color: theme.dashboard.hero.text,
  px: 2.25,
  "&:hover": {
    borderColor: theme.dashboard.hero.text,
    bgcolor: theme.dashboard.hero.profileHover,
  },
})) as typeof Button;
