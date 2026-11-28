import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import AccountMenu from "./AccountMenu";
import Brand from "./Brand";
import { tokens } from "../theme";

const WIDTH = 264;

/** The frame every signed-in page lives in: sidebar (a drawer on phones), a quiet top bar, and the page. */
export default function DashShell({ role, nav, children }) {
  const { pathname } = useLocation();
  const { currentUser } = useSelector((s) => s.user);
  const [open, setOpen] = useState(false);
  const school = currentUser?.schoolName || currentUser?.school?.schoolName;

  const active = (item) => (item.exact ? pathname === "/" || pathname === item.to || pathname === `/${role}/dashboard` : pathname.startsWith(item.to));
  const current = nav.find(active);
  const account = [
    { to: `/${role}/profile`, label: "Profile", Icon: AccountCircleOutlinedIcon },
    { to: "/logout", label: "Sign out", Icon: LogoutIcon },
  ];

  const Item = ({ item }) => (
    <ListItemButton component={Link} to={item.to} selected={active(item)} onClick={() => setOpen(false)} aria-current={active(item) ? "page" : undefined}>
      <ListItemIcon sx={active(item) ? { color: tokens.ink } : undefined}><item.Icon fontSize="small" /></ListItemIcon>
      <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: active(item) ? 600 : 500 }} />
    </ListItemButton>
  );

  const content = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2.5, pt: 2.5, pb: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Brand to="/" />
        <IconButton onClick={() => setOpen(false)} aria-label="Close menu" sx={{ display: { md: "none" } }}><CloseIcon /></IconButton>
      </Box>
      <Box sx={{ mx: 2, mb: 2, px: 1.75, py: 1.25, bgcolor: tokens.soft, borderRadius: "14px" }}>
        <Box className="label">{role}</Box>
        <Box sx={{ mt: 0.5, fontSize: 15, fontWeight: 500, color: tokens.ink, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{school || "Your school"}</Box>
      </Box>
      <List component="nav" aria-label="Main" sx={{ flex: 1, py: 0 }}>
        {nav.map((item) => <Item key={item.to} item={item} />)}
      </List>
      <Divider sx={{ mx: 2 }} />
      <List component="nav" aria-label="Account" subheader={<ListSubheader component="div" sx={{ px: 3 }}>Account</ListSubheader>} sx={{ pb: 2 }}>
        {account.map((item) => <Item key={item.to} item={item} />)}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Box component="aside" sx={{ display: { xs: "none", md: "block" }, width: WIDTH, flex: "none" }}>
        <Box sx={{ position: "fixed", top: 0, bottom: 0, width: WIDTH, borderRight: `1px solid ${tokens.line}`, overflowY: "auto" }}>{content}</Box>
      </Box>
      <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { md: "none" }, "& .MuiDrawer-paper": { width: WIDTH } }} ModalProps={{ keepMounted: true }}>{content}</Drawer>

      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <Box component="header" sx={{ position: "sticky", top: 0, zIndex: 10, height: 64, px: { xs: 2, md: 4 }, display: "flex", alignItems: "center", gap: 1.5, bgcolor: "rgba(251,251,249,0.86)", backdropFilter: "saturate(1.4) blur(14px)", borderBottom: `1px solid ${tokens.line}` }}>
          <IconButton onClick={() => setOpen(true)} aria-label="Open menu" edge="start" sx={{ display: { md: "none" } }}><MenuIcon /></IconButton>
          <Box component="h1" sx={{ m: 0, flex: 1, fontSize: 18, fontWeight: 600, letterSpacing: "-0.025em" }}>{current ? current.label : role}</Box>
          <AccountMenu />
        </Box>
        <Box component="main" id="main" sx={{ flex: 1, px: { xs: 2, md: 4 }, py: { xs: 3, md: 4 }, width: "100%", maxWidth: 1280 }}>{children}</Box>
      </Box>
    </Box>
  );
}
