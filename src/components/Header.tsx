import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import ThemeSwitcher from "./ThemeSwitcher";
import { Typography, useMediaQuery, useTheme } from "@mui/material";

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: isMobile ? 0 : 1, borderColor: "divider" }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ textAlign: "left", flexGrow: 1 }}
        >
          To-Do List
        </Typography>
        <ThemeSwitcher />
      </Toolbar>
    </AppBar>
  );
}
