import { createTheme } from "@mui/material/styles";

// One place for the look of the whole app. Same language as the portfolio: warm paper, ink text, one green accent.
export const tokens = {
  bg: "#fbfbf9",
  soft: "#f1f1ee",
  paper: "#ffffff",
  ink: "#111112",
  body: "#3d3e43",
  mute: "#6b6c72",
  line: "#e4e4e1",
  accent: "#34bb78",
  accentInk: "#1b7a4b",
  danger: "#b42318",
  warn: "#a15c07",
};

const sans = '"Mona Sans", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif';
export const mono = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: tokens.ink, contrastText: "#fff" },
    secondary: { main: tokens.accentInk },
    success: { main: tokens.accentInk },
    error: { main: tokens.danger },
    warning: { main: tokens.warn },
    background: { default: tokens.bg, paper: tokens.paper },
    text: { primary: tokens.ink, secondary: tokens.mute },
    divider: tokens.line,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: sans,
    h1: { fontWeight: 600, letterSpacing: "-0.04em" },
    h2: { fontWeight: 600, letterSpacing: "-0.04em" },
    h3: { fontWeight: 600, letterSpacing: "-0.035em" },
    h4: { fontWeight: 600, letterSpacing: "-0.03em" },
    h5: { fontWeight: 600, letterSpacing: "-0.025em" },
    h6: { fontWeight: 600, letterSpacing: "-0.02em" },
    subtitle1: { fontWeight: 500, letterSpacing: "-0.01em" },
    button: { textTransform: "none", fontWeight: 500, letterSpacing: "-0.01em" },
    body1: { color: tokens.body },
    body2: { color: tokens.body },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: tokens.bg, color: tokens.ink, WebkitFontSmoothing: "antialiased" },
        "::selection": { background: tokens.accent, color: tokens.ink },
        "*:focus-visible": { outline: `2px solid ${tokens.accentInk}`, outlineOffset: 2 },
        // a table inside a bordered panel shouldn't draw a second border
        ".MuiPaper-root .MuiTableContainer-root": { border: 0, borderRadius: 0, borderTop: `1px solid ${tokens.line}` },
        "@media (prefers-reduced-motion: reduce)": { "*": { animationDuration: "0.01ms !important", transitionDuration: "0.01ms !important" } },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 40, paddingInline: 20, fontSize: 15, transition: "background-color .2s, border-color .2s, transform .15s", "&:active": { transform: "scale(0.98)" } },
        containedPrimary: { "&:hover": { backgroundColor: "#2b2b2f" } },
        outlinedPrimary: { borderColor: tokens.line, "&:hover": { borderColor: tokens.ink, backgroundColor: "transparent" } },
        sizeSmall: { minHeight: 32, paddingInline: 14, fontSize: 13 },
        sizeLarge: { minHeight: 48, paddingInline: 26, fontSize: 16 },
      },
    },
    MuiButtonGroup: { defaultProps: { disableElevation: true } },
    MuiIconButton: { styleOverrides: { root: { "&:hover": { backgroundColor: tokens.soft } } } },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundImage: "none" },
        elevation0: { border: `1px solid ${tokens.line}` },
        elevation1: { border: `1px solid ${tokens.line}`, boxShadow: "none" },
        rounded: { borderRadius: 18 },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 18, border: `1px solid ${tokens.line}`, boxShadow: "none" } } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "inherit" },
      styleOverrides: { root: { backgroundColor: "rgba(251,251,249,0.86)", backdropFilter: "saturate(1.4) blur(14px)", color: tokens.ink, border: 0, borderBottom: `1px solid ${tokens.line}` } },
    },
    MuiToolbar: { styleOverrides: { root: { minHeight: 64 } } },
    MuiDrawer: { styleOverrides: { paper: { backgroundColor: tokens.bg, borderRight: `1px solid ${tokens.line}` } } },
    MuiDivider: { styleOverrides: { root: { borderColor: tokens.line } } },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12, marginInline: 8, marginBlock: 2, paddingBlock: 9,
          "&:hover": { backgroundColor: tokens.soft },
          "&.Mui-selected": { backgroundColor: tokens.soft, "&:hover": { backgroundColor: tokens.soft } },
        },
      },
    },
    MuiListItemIcon: { styleOverrides: { root: { minWidth: 40, color: tokens.mute } } },
    MuiListItemText: { styleOverrides: { primary: { fontSize: 15, fontWeight: 500 } } },
    MuiListSubheader: { styleOverrides: { root: { backgroundColor: "transparent", fontFamily: mono, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: tokens.mute, lineHeight: "32px" } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12, backgroundColor: tokens.paper,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: tokens.line },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: tokens.mute },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: tokens.ink, borderWidth: 1.5 },
        },
        input: { "&::placeholder": { color: tokens.mute, opacity: 0.8 } },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { color: tokens.mute, "&.Mui-focused": { color: tokens.ink } } } },
    MuiSelect: { styleOverrides: { select: { borderRadius: 12 } } },
    MuiTableContainer: { styleOverrides: { root: { borderRadius: 14, border: `1px solid ${tokens.line}`, boxShadow: "none", backgroundColor: tokens.paper } } },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${tokens.line}`, fontSize: 14, color: tokens.body,
          // row actions are smaller than page-level buttons
          "& .MuiButton-root": { minHeight: "34px !important", paddingInline: "14px !important", fontSize: "14px !important" },
          "& .MuiButtonGroup-root .MuiButton-root": { paddingInline: "12px !important" },
        },
        head: { backgroundColor: tokens.soft, color: tokens.mute, fontFamily: mono, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, borderBottom: `1px solid ${tokens.line}` },
      },
    },
    MuiTableRow: { styleOverrides: { root: { "&:last-child td": { borderBottom: 0 } } } },
    MuiTablePagination: { styleOverrides: { root: { color: tokens.mute, borderTop: `1px solid ${tokens.line}` } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 500 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: tokens.ink, borderRadius: 8, fontSize: 12 } } },
    MuiTab: { styleOverrides: { root: { textTransform: "none", fontWeight: 500, fontSize: 15 } } },
    MuiTabs: { styleOverrides: { indicator: { backgroundColor: tokens.ink, height: 2 } } },
    MuiBottomNavigation: { styleOverrides: { root: { backgroundColor: tokens.bg, borderTop: `1px solid ${tokens.line}` } } },
    MuiBottomNavigationAction: { styleOverrides: { root: { "&.Mui-selected": { color: tokens.ink } } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 999, height: 6, backgroundColor: tokens.soft } } },
    MuiAvatar: { styleOverrides: { root: { backgroundColor: tokens.ink, color: "#fff", fontWeight: 500 } } },
    MuiMenu: { styleOverrides: { paper: { borderRadius: 14, border: `1px solid ${tokens.line}`, boxShadow: "0 10px 30px rgba(17,17,18,0.08)" } } },
  },
});

export default theme;
