import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <Box
      component={motion.footer}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      sx={{
        mt: 10,
        py: 3,
        textAlign: 'center',
        backdropFilter: 'blur(12px)',
        background: 'rgba(10,25,41,0.85)', // ✅ same as header when scrolled
        borderTop: '1px solid rgba(255,255,255,0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle animated glow line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '40%' }}
        transition={{ duration: 1 }}
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #00c8e6, transparent)',
          margin: '0 auto 12px auto',
          opacity: 0.6,
        }}
      />

      {/* Copyright */}
      <Typography
        component={motion.p}
        whileHover={{ letterSpacing: '2px', color: '#00c8e6' }}
        transition={{ duration: 0.3 }}
        sx={{
          color: '#fff',
          opacity: 0.7,
          fontSize: '0.85rem',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          fontWeight: 300,
        }}
      >
        © {new Date().getFullYear()} IRDSM Aviation — All Rights Reserved
      </Typography>
    </Box>
  );
};

export default Footer;