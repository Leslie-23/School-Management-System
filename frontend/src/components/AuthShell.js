import { Box, Container } from "@mui/material";
import Brand from "./Brand";
import Preview from "./Preview";

/** Layout for sign-in and sign-up: the form on the left, a quiet product preview on the right (hidden on phones). */
export default function AuthShell({ children }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(420px, 1fr) 1fr" }, bgcolor: "background.default" }}>
      <Box sx={{ display: "flex", flexDirection: "column", px: { xs: 2.5, sm: 6, md: 8 }, py: { xs: 2.5, md: 4 } }}>
        <Brand />
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", py: 6 }}>
          <Box sx={{ width: "100%", maxWidth: 420 }}>{children}</Box>
        </Box>
      </Box>
      <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", justifyContent: "center", bgcolor: "#f1f1ee", m: 2, borderRadius: "28px", p: 6 }}>
        <Preview />
      </Box>
    </Box>
  );
}
