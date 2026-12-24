import { Box, IconButton, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import AccountMenu from './AccountMenu';
import { AppBar, Drawer } from './styles';
import { INSTIKIT, academicYear } from '../theme/instikit';

export const InstikitAppBar = ({ open, onToggle }) => {
  const { currentUser, currentRole } = useSelector((state) => state.user);
  const name = currentUser?.name || currentUser?.schoolName || currentRole || 'User';
  return (
    <AppBar
      position="fixed"
      open={open}
      sx={{
        bgcolor: '#fff',
        color: INSTIKIT.text,
        boxShadow: 'none',
        borderBottom: '1px solid #EEE',
      }}
    >
      <Toolbar sx={{ minHeight: 68, px: { xs: 1.5, sm: 2.5 } }}>
        <IconButton edge="start" onClick={onToggle} sx={{ mr: 1.5, color: '#222', ...(open && { display: { sm: 'none' } }) }}>
          <MenuIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: { xs: 16, sm: 18 }, lineHeight: 1.2 }}>
            Welcome {name}
          </Typography>
          <Typography sx={{ color: INSTIKIT.muted, fontSize: 13 }}>
            {academicYear()}
          </Typography>
        </Box>
        <IconButton component={Link} to={`/${currentRole}/profile`} sx={{ color: '#333', mr: 0.5 }} aria-label="settings">
          <SettingsOutlinedIcon />
        </IconButton>
        <AccountMenu />
      </Toolbar>
    </AppBar>
  );
};

export const InstikitDrawerHeader = ({ open, onToggle }) => (
  <Toolbar sx={{ minHeight: 68, px: 2, justifyContent: 'space-between' }}>
    <Box
      sx={{
        width: 40,
        height: 40,
        borderRadius: 1.5,
        bgcolor: INSTIKIT.maroon,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 20,
      }}
    >
      S
    </Box>
    {open && (
      <Typography sx={{ flex: 1, ml: 1.5, fontWeight: 700, color: INSTIKIT.maroon }}>
        School
      </Typography>
    )}
    <IconButton onClick={onToggle} sx={{ display: { xs: 'none', sm: 'flex' } }}>
      <ChevronLeftIcon />
    </IconButton>
  </Toolbar>
);

export const instikitDrawerSx = {
  '& .MuiDrawer-paper': {
    borderRight: '1px solid #EEE',
    boxShadow: 'none',
    bgcolor: '#fff',
  },
};

export { Drawer as InstikitDrawer };
