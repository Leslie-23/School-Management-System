import { Box } from "@mui/material";
import { mono, tokens } from "../theme";

// A small picture of the product, built from the same components as the product. Sample figures, labelled as such.
const STATS = [["Students", "482"], ["Classes", "18"], ["Attendance", "94%"]];
const ROWS = [
  ["Class 6B", "Mathematics", "Marks entered", "ok"],
  ["Class 4A", "English", "Attendance taken", "ok"],
  ["Class 5C", "Science", "Marks due Friday", "due"],
  ["Class 3A", "Social studies", "Attendance taken", "ok"],
];

export default function Preview() {
  return (
    <Box aria-hidden sx={{ bgcolor: tokens.paper, border: `1px solid ${tokens.line}`, borderRadius: "22px", p: { xs: 2, md: 3 }, boxShadow: "0 24px 60px -24px rgba(17,17,18,.18)", maxWidth: 520, width: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Box className="label">This term</Box>
        <Box className="label">Sample data</Box>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.25 }}>
        {STATS.map(([k, v]) => (
          <Box key={k} sx={{ bgcolor: tokens.soft, borderRadius: "14px", p: 1.75 }}>
            <Box sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>{v}</Box>
            <Box className="label" sx={{ mt: 1 }}>{k}</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ mt: 2, border: `1px solid ${tokens.line}`, borderRadius: "14px", overflow: "hidden" }}>
        {ROWS.map(([cls, sub, what, st], i) => (
          <Box key={cls} sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1.75, py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: st === "ok" ? tokens.accent : "#e2a23b", flex: "none" }} />
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Box sx={{ fontSize: 14, fontWeight: 500, color: tokens.ink }}>{cls} <Box component="span" sx={{ color: tokens.mute, fontWeight: 400 }}>· {sub}</Box></Box>
            </Box>
            <Box sx={{ fontFamily: mono, fontSize: 11, color: st === "ok" ? tokens.accentInk : tokens.warn, whiteSpace: "nowrap" }}>{what}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
