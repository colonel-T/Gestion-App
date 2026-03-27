import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem
} from '@mui/material';

import NotificationsIcon from '@mui/icons-material/Notifications';

const Header: React.FC = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#2f3640' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        
        {/* LEFT */}
        <Typography variant="h6">
          School Dashboard
        </Typography>

        {/* RIGHT */}
        <Box>
          {/* Notifications */}
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>

          {/* Profile */}
          <IconButton onClick={handleMenuOpen} color="inherit">
            <Avatar sx={{ bgcolor: '#00a8ff' }}>S</Avatar>
          </IconButton>

          {/* Dropdown Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Header;