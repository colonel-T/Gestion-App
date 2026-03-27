import React from 'react';
import { Box } from '@mui/material';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const Students: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1, pb: '60px' }}> {/* padding-bottom for footer */}
        <Header />
        <Box sx={{ p: 3 }}>
          <h1>Students Page</h1>
          <p>Here you can manage all students.</p>
        </Box>
        <Footer />
      </Box>
    </Box>
  );
};

export default Students;