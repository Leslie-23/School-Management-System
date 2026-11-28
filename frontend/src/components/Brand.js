import { Link } from "react-router-dom";
import { Box } from "@mui/material";

/** The little mark + name that sits top-left on the public pages. */
export default function Brand({ to = "/" }) {
  return (
    <Box component={Link} to={to} aria-label="PAL School home" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25, color: "text.primary" }}>
      <Box aria-hidden sx={{ width: 32, height: 32, borderRadius: "10px", bgcolor: "text.primary", color: "#fff", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 600, letterSpacing: "-0.04em" }}>P</Box>
      <Box component="span" sx={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.03em" }}>PAL School</Box>
    </Box>
  );
}
