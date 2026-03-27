import React from 'react';
import { Box } from '@mui/material';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const Teachers: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1, pb: '60px' }}> {/* padding-bottom for footer */}
        <Header />
        <Box sx={{ p: 3 }}>
          <h1>Teachers Page</h1>
          <p>Here you can manage all teachers.</p>
        </Box>
        <Footer />
      </Box>
    </Box>
  );
};

export default Teachers;