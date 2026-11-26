
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#D6FF3D" : "#A8AEC5",
    fontWeight: 600,
    fontSize: "0.9rem",
    textTransform: "none",
    minWidth: "auto",
    "&:hover": { color: "#F6F4EE", backgroundColor: "transparent" },
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(9, 11, 24, 0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #30385C",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: "76px", justifyContent: "space-between" }}>
          <Typography
            component={NavLink}
            to="/"
            sx={{
              color: "#F6F4EE",
              textDecoration: "none",
              fontWeight: 800,
              fontSize: "1.15rem",
              letterSpacing: "-0.04em",
            }}
          >
            ARAVIND <Box component="span" sx={{ color: "#D6FF3D" }}>D.</Box>
          </Typography>

          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {links.map((link) => (
                <Button
                  key={link.path}
                  component={NavLink}
                  to={link.path}
                  end={link.path === "/"}
                  sx={linkStyle}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                variant="contained"
                color="secondary"
                endIcon={<ArrowOutwardIcon />}
                href="/resume.pdf"
                sx={{ ml: 2 }}
              >
                Resume
              </Button>
            </Box>
          )}

          {isMobile && (
            <IconButton
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              sx={{ color: "#F6F4EE" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: "#11152B",
            color: "#F6F4EE",
            borderLeft: "1px solid #30385C",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
          <Typography fontWeight={800}>NAVIGATION</Typography>
          <IconButton onClick={() => setOpen(false)} sx={{ color: "#F6F4EE" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {links.map((link) => (
            <ListItem key={link.path} disablePadding>
              <ListItemButton
                component={NavLink}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setOpen(false)}
                sx={{
                  "&.active": { color: "#D6FF3D" },
                  color: "#A8AEC5",
                  px: 3,
                  py: 1.5,
                }}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
