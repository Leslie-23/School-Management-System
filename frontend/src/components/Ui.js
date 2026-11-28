import CountUp from "react-countup";
import { Box } from "@mui/material";
import { tokens } from "../theme";

/** A big number with a small label. Only ever pass real figures. */
export function Stat({ label, value, suffix, note }) {
  const n = Number(value);
  return (
    <Box sx={{ bgcolor: tokens.paper, border: `1px solid ${tokens.line}`, borderRadius: "18px", p: { xs: 2.25, md: 3 }, minHeight: 148, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box className="label">{label}</Box>
      <Box>
        <Box sx={{ fontSize: "clamp(40px, 4.4vw, 60px)", fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1, color: tokens.ink }}>
          {Number.isFinite(n) ? <CountUp start={0} end={n} duration={1.4} suffix={suffix} /> : "–"}
        </Box>
        {note && <Box sx={{ mt: 1, fontSize: 14, color: tokens.mute }}>{note}</Box>}
      </Box>
    </Box>
  );
}

export function StatGrid({ children, cols = 3 }) {
  return <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${cols}, 1fr)` }, "& > :last-child:nth-child(odd)": { gridColumn: { xs: "1 / -1", md: "auto" } } }}>{children}</Box>;
}

/** Title block at the top of a page: small label, big heading, optional line of text and an action on the right. */
export function PageHeader({ label, title, text, action }) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, flexWrap: "wrap", mb: { xs: 3, md: 4 } }}>
      <Box>
        {label && <Box className="label">{label}</Box>}
        <Box component="h2" sx={{ m: 0, mt: label ? 1.25 : 0, fontSize: "clamp(28px, 3.4vw, 42px)", fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1.05 }}>{title}</Box>
        {text && <Box component="p" sx={{ m: 0, mt: 1, color: tokens.mute, fontSize: 16, maxWidth: "60ch" }}>{text}</Box>}
      </Box>
      {action}
    </Box>
  );
}

export function Panel({ title, children, sx }) {
  return (
    <Box component="section" sx={{ bgcolor: tokens.paper, border: `1px solid ${tokens.line}`, borderRadius: "18px", overflow: "hidden", "& .MuiTableContainer-root": { border: 0, borderRadius: 0, borderTop: `1px solid ${tokens.line}` }, ...sx }}>
      {title && <Box sx={{ px: { xs: 2.25, md: 3 }, pt: 2.5, pb: 1.5, fontSize: 18, fontWeight: 600, letterSpacing: "-0.025em" }}>{title}</Box>}
      {children}
    </Box>
  );
}

export function Empty({ title, text }) {
  return (
    <Box sx={{ px: 3, py: 6, textAlign: "center" }}>
      <Box sx={{ fontSize: 17, fontWeight: 500, color: tokens.ink }}>{title}</Box>
      {text && <Box sx={{ mt: 0.75, fontSize: 15, color: tokens.mute, maxWidth: "44ch", mx: "auto" }}>{text}</Box>}
    </Box>
  );
}

/** "Class 1" stays "Class 1"; a class called just "5" becomes "Class 5". */
export const classLabel = (name) => (!name ? "" : /^class\b/i.test(String(name)) ? String(name) : `Class ${name}`);
