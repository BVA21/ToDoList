import IconButton from '@mui/material/IconButton';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useTheme } from '@mui/material/styles';
import { useContext } from 'react';
import { ColorModeContext } from '../theme/ThemeContext';

export default function ThemeSwitcher() {
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);

  const toggleMode = () => {
    colorMode.toggleColorMode();
  };

  const icon = theme.palette.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />;

  return (
      <IconButton onClick={toggleMode} size="small">
        {icon}
      </IconButton>
  );
}