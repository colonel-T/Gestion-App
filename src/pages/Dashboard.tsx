import React from 'react';
import { Box, Fade } from '@mui/material';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import DashboardCards from '../components/DashboardCards';
import UserList from '../components/UserList';

const Dashboard: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />

      <Fade in={true} timeout={600}>
        <Box sx={{ flexGrow: 1, pb: '60px' }}> {/* add padding-bottom so content doesn't overlap footer */}
          <Header />
          <DashboardCards />
          <UserList />
          <Footer />
        </Box>
      </Fade>
    </Box>
  );
};

export default Dashboard;