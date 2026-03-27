import React from 'react';
import { Box, Typography, Grid, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';
import HomeHeader from '../components/HomeHeader';
import Footer from '../components/Footer';

const countries = [
  'Canada 🇨🇦',
  'Russia',
  'Belarus 🇧🇾',
  'Albania',
  'Latvia',
  'Serbia',
  'China',
  'New Zealand',
  'France',
];

const VisaServices: React.FC = () => {
  return (
    <Box>
      <HomeHeader />

      {/* HERO */}
      <Box
        sx={{
          height: { xs: 350, md: 500 },
          backgroundImage: 'url(/assets/services/visa.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(0,0,0,0.5)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ zIndex: 2, textAlign: 'center' }}
        >
          <Typography variant="h3" sx={{ color: '#fff', fontWeight: 'bold' }}>
            Visa Assistance Services
          </Typography>
          <Typography variant="h6" sx={{ color: '#ddd', mt: 2 }}>
            Study & travel abroad with confidence
          </Typography>
        </motion.div>
      </Box>

      {/* INTRO */}
      <Box sx={{ py: 10, px: { xs: 2, md: 8 }, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
          We Make Your Travel Dreams Possible
        </Typography>

        <Typography sx={{ maxWidth: 800, mx: 'auto', color: '#555' }}>
          We provide professional visa assistance for students and visitors.
          With our trusted international network, we handle applications
          efficiently and increase your chances of success — even in complex cases.
        </Typography>
      </Box>

      {/* STUDENT VISA */}
      <Box sx={{ py: 8, px: { xs: 2, md: 8 }, backgroundColor: '#f4f6f8' }}>
        <Typography variant="h5" sx={{ mb: 6, fontWeight: 600, textAlign: 'center' }}>
          🎓 Student Visa Assistance
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {countries.map((country, idx) => (
            <Grid sx={{ width: { xs: '100%', md: '45%' } }}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    borderRadius: 3,
                    boxShadow: '0 10px 20px rgba(0,0,0,0.08)',
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {country}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Typography sx={{ mt: 6, textAlign: 'center', maxWidth: 800, mx: 'auto', color: '#555' }}>
          For these destinations, we have trusted partners on the ground.
          This allows us to confidently manage your admission and visa process from start to finish.
        </Typography>
      </Box>

      {/* VISITOR VISA */}
      <Box sx={{ py: 10, px: { xs: 2, md: 8 }, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 4, fontWeight: 600 }}>
          ✈️ Visitor Visa Assistance
        </Typography>

        <Typography sx={{ maxWidth: 800, mx: 'auto', color: '#555' }}>
          Every visitor visa application is unique. We analyze your profile and
          guide you step-by-step to maximize your chances of approval.
        </Typography>
      </Box>

      {/* WHY CHOOSE US */}
      <Box sx={{ py: 10, px: { xs: 2, md: 8 }, backgroundColor: '#f4f6f8' }}>
        <Typography variant="h5" sx={{ textAlign: 'center', mb: 6, fontWeight: 600 }}>
          Why Choose Us?
        </Typography>

        <Grid container spacing={4}>
          {[
            'Strong international network',
            'Fast and reliable processing',
            'Personalized guidance',
            'Experience with complex cases',
          ].map((item, idx) => (
            <Grid sx={{ width: { xs: '100%', md: '45%' } }}>
              <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
                <Typography>{item}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA */}
      <Box
        sx={{
          py: 10,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #0a3d62, #3c6382)',
          color: '#fff',
        }}
      >
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
          Start Your Application Today
        </Typography>

        <Typography sx={{ mb: 4 }}>
          Let us guide you step by step toward your international journey.
        </Typography>

        <Button
          href="/inscription"
          variant="contained"
          size="large"
          sx={{
            backgroundColor: '#ff4d4d',
            '&:hover': { backgroundColor: '#e60000' },
          }}
        >
          Apply Now
        </Button>
      </Box>

      <Footer />
    </Box>
  );
};

export default VisaServices;