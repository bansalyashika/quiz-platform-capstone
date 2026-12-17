import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

const links = [
  { label: "Home", to: "/" },
  { label: "My Quizes", to: "/my-quiz" },
  { label: "Play Quiz", to: "/auth" },
];

export default function Navbar() {
  const fullName = useAppSelector((state) => state.user.fullName);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ bgcolor: "#fff", color: "#000", borderBottom: "1px solid #eee" }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          flexWrap: "wrap",
          px: { xs: 2, md: 6 },
        }}
      >
        {/* Swap this for <img src={logo} /> once you export the logo from Figma into src/assets */}
        <Typography
          variant="h6"
          component={NavLink}
          to="/"
          sx={{ color: "inherit", textDecoration: "none", fontWeight: 700 }}
        >
          Quiz Platform
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {links.map((link) => (
            <Button
              key={link.label}
              component={NavLink}
              to={link.to}
              end={link.to === "/"}
              sx={{
                color: "text.primary",
                "&.active": { color: "primary.main" },
              }}
            >
              {link.label}
            </Button>
          ))}
          {fullName && (
            <Typography sx={{ ml: 2, fontWeight: 600 }}>{fullName}</Typography>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
