import React, { useState } from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';

const Sidebar: React.FC = () => {
  const [active, setActive] = useState('Dashboard');
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Students', icon: <SchoolIcon />, path: '/students' },
    { text: 'Teachers', icon: <PersonIcon />, path: '/teachers' }
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 220,
        [`& .MuiDrawer-paper`]: {
          width: 220,
          boxSizing: 'border-box',
          background: '#1e272e',
          color: '#fff'
        },
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            onClick={() => {
              setActive(item.text);
              navigate(item.path);
            }}
            sx={{
              transition: '0.3s',
              backgroundColor: active === item.text ? '#485460' : 'transparent',
              '&:hover': {
                backgroundColor: '#3d3d3d',
                paddingLeft: '25px',
              }
            }}
          >
            <ListItemIcon sx={{ color: 'white' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;