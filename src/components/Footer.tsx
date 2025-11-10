import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { Telegram, GitHub } from "@mui/icons-material";

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(1, 2),
        borderTop: 1,
        borderColor: "divider",
        backgroundColor: theme.palette.background.default,
        zIndex: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", gap: "16px" }}>
        <Typography variant="body2" color="text.secondary">
          <Link
            href="https://t.me/bva21"
            color="inherit"
            underline="hover"
            target="_blank"
            rel="noopener"
            sx={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Telegram />
            Telegram
          </Link>
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          <Link
            href="https://github.com/bva21"
            color="inherit"
            underline="hover"
            target="_blank"
            rel="noopener"
            sx={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <GitHub />
            GitHub
          </Link>
        </Typography>
      </div>
      <Typography variant="body2" color="text.secondary" align="center">
        Powered by BVA
      </Typography>
    </Box>
  );
}
