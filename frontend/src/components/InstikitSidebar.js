import * as React from 'react';
import { Box, Collapse, Divider, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Link, useLocation } from 'react-router-dom';
import { INSTIKIT } from '../theme/instikit';

const isActive = (location, item) => {
  const match = item.match || [item.to];
  return match.some((path) => {
    if (path === '/' || path === item.to && (item.to === '/' || item.to.endsWith('/dashboard'))) {
      return location.pathname === path || location.pathname.endsWith('/dashboard');
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  });
};

const Item = ({ item, location }) => {
  const selected = isActive(location, item);
  return (
    <ListItemButton
      component={Link}
      to={item.to}
      selected={selected}
      sx={{
        py: 1.15,
        px: 2,
        borderBottom: '1px solid #F1F1F1',
        bgcolor: selected ? 'rgba(155, 27, 75, 0.08)' : 'transparent',
        '&.Mui-selected': { bgcolor: 'rgba(155, 27, 75, 0.08)' },
        '&:hover': { bgcolor: 'rgba(155, 27, 75, 0.06)' },
      }}
    >
      {item.icon ? (
        <ListItemIcon sx={{ minWidth: 36, color: selected ? INSTIKIT.maroon : '#444' }}>
          {item.icon}
        </ListItemIcon>
      ) : (
        <ChevronRightIcon sx={{ mr: 1.2, fontSize: 18, color: '#777' }} />
      )}
      <ListItemText
        primary={
          <Typography sx={{ fontWeight: selected ? 700 : 500, fontSize: '0.95rem', color: selected ? INSTIKIT.maroon : '#222' }}>
            {item.text}
          </Typography>
        }
      />
    </ListItemButton>
  );
};

const Group = ({ group, location }) => {
  const anyActive = (group.items || []).some((item) => isActive(location, item));
  const [open, setOpen] = React.useState(true);
  React.useEffect(() => {
    if (anyActive) setOpen(true);
  }, [anyActive]);

  return (
    <Box>
      <ListItemButton
        onClick={() => setOpen((v) => !v)}
        sx={{ py: 1.35, px: 2, borderBottom: '1px solid #F1F1F1' }}
      >
        <ListItemIcon sx={{ minWidth: 36, color: '#333' }}>{group.icon}</ListItemIcon>
        <ListItemText
          primary={<Typography sx={{ fontWeight: 600, fontSize: '0.98rem', color: '#222' }}>{group.title}</Typography>}
        />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List disablePadding sx={{ pl: 1, bgcolor: '#FAFAFA' }}>
          {group.items.map((item) => (
            <Item key={item.text} item={item} location={location} />
          ))}
        </List>
      </Collapse>
    </Box>
  );
};

const InstikitSidebar = ({ quickItems = [], groups = [], userItems = [] }) => {
  const location = useLocation();
  return (
    <Box sx={{ height: '100%', bgcolor: '#fff' }}>
      <List disablePadding>
        {quickItems.map((item) => (
          <Item key={item.text} item={item} location={location} />
        ))}
      </List>
      {groups.map((group) => (
        <Group key={group.title} group={group} location={location} />
      ))}
      {userItems.length > 0 && (
        <>
          <Divider sx={{ my: 1 }} />
          <List disablePadding>
            {userItems.map((item) => (
              <Item key={item.text} item={item} location={location} />
            ))}
          </List>
        </>
      )}
      <Typography sx={{ px: 2, py: 2, color: '#9A9A9A', fontSize: 12 }}>
        School Management
      </Typography>
    </Box>
  );
};

export default InstikitSidebar;
