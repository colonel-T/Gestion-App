import React from 'react';
import { Box, Typography, Grid, Paper, Button, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import HomeHeader from '../components/HomeHeader';
import Footer from '../components/Footer';

interface Service {
  title: string;
  desc: string;
  icon?: string;
  link?: string;
}

const services: Service[] = [
  { title: 'Pilot Training', desc: 'ATPL, CPL & simulator sessions for professional pilots.', icon: '/assets/icons/flight.png', link: '/formations' },
  { title: 'Aircraft Maintenance', desc: 'Hands-on aircraft maintenance courses for engineers.', icon: '/assets/icons/maintenance.png', link: '/formations' },
  { title: 'Cabin Crew Training', desc: 'Safety, service & operations for professional cabin crew.', icon: '/assets/icons/cabin.png', link: '/formations' },
{
  title: 'Visa Assistance (Students & Visitors)',
  desc: 'We provide expert visa assistance for students targeting countries such as Canada, Russia, Belarus, Albania, Latvia, and Serbia. With our trusted network on the ground, we confidently handle applications with efficiency and reliability. Visitor visa support is tailored to each client’s profile and destination.',
  icon: '/assets/services/visa.png',
  link: '/visa-services'
},
  { title: 'Air Traffic Services', desc: 'ATC courses covering operations, safety & regulations.', icon: '/assets/icons/atc.png', link: '/formations' },
  { title: 'Simulator Programs', desc: 'Realistic simulator sessions for practical pilot training.', icon: '/assets/icons/simulator.png', link: '/formations' },
  { title: 'Aviation Management', desc: 'Airline & airport operations, management, and safety courses.', icon: '/assets/icons/management.png', link: '/formations' },
];

const testimonialSettings = {
  dots: true,
  infinite: true,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 7000,
};

const ServicesPage: React.FC = () => {
  return (
    <Box>
      {/* Header */}
      <HomeHeader />

      {/* Hero Section */}
      <Box
        sx={{
          height: { xs: 400, md: 550 },
          backgroundImage: 'url(/assets/services/aircraft.jpg)',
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
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, rgba(206, 203, 203, 0.76), rgba(0,0,0,0.3))',
          }}
        />
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
          <Typography
            variant="h2"
            sx={{
              color: '#fcf9f9c9',
              textAlign: 'center',
              fontWeight: 'bold',
              textShadow: '2px 2px 10px rgba(255, 255, 255, 0.93)',
            }}
          >
            Our Services
          </Typography>
          <Typography
            variant="h5"
            sx={{ color: '#ffffff', mt: 2, textAlign: 'center', maxWidth: 600, mx: 'auto' }}
          >
            Discover our professional aviation training programs designed for future pilots, cabin crew, engineers, aviation leaders and much others.
          </Typography>
        </motion.div>
      </Box>

      {/* Services Section */}
      <Box sx={{ py: 10, px: { xs: 2, md: 8 }, backgroundColor: '#f4f6f8' }}>
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ mb: 8, fontWeight: 600 }}>
          What We Offer
        </Typography>

        <Grid container spacing={6} justifyContent="center">
          {services.map((service, idx) => (
            <Grid 
  key={idx} 
  sx={{ 
    width: { xs: '100%', md: '50%' }, 
    ml: { md: 1 } 
  }}
>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                <Paper
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    p: 6,
                    borderRadius: 3,
                    background: 'linear-gradient(145deg, #ffffff, #e6f0ff)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.08)',
                    transition: 'transform 0.3s, box-shadow 0.3s, background 0.3s',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                      background: 'linear-gradient(145deg, #e6f0ff, #ffffff)',
                    },
                  }}
                >
                  {service.icon && (
                    <Box
                      component="img"
                      src={service.icon}
                      alt={service.title}
                      sx={{
                        width: 80,
                        height: 80,
                        mb: 3,
                        transition: 'transform 0.3s, filter 0.3s',
                        '&:hover': { transform: 'scale(1.2)', filter: 'brightness(1.2)' },
                      }}
                    />
                  )}
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555', mb: 3 }}>
                    {service.desc}
                  </Typography>
                  {service.link && (
                    <Button href={service.link} variant="contained" size="small">
                      Learn More
                    </Button>
                  )}
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Parallax CTA Section */}
      <Box
        sx={{
          height: { xs: 300, md: 450 },
          backgroundImage: 'url(/assets/images/parallax-cta.jpg)',
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          my: 6,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(0,0,0,0.45)',
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'center', zIndex: 2 }}
        >
          <Typography variant="h3" sx={{ color: '#fff', fontWeight: 'bold', mb: 3 }}>
            Ready to Take Flight?
          </Typography>
          <Typography variant="h6" sx={{ color: '#fff', mb: 4, maxWidth: 600, mx: 'auto' }}>
            Join our professional aviation programs and start your career in the skies today.
          </Typography>
          <Button
            href="/inscription"
            variant="contained"
            size="large"
            sx={{ backgroundColor: '#ff4d4d', '&:hover': { backgroundColor: '#e60000' } }}
          >
            Apply Now
          </Button>
        </motion.div>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ py: 12, px: { xs: 2, md: 8 }, backgroundColor: '#fff' }}>
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ mb: 8 }}>
          What Our Students Say
        </Typography>

        <Slider {...testimonialSettings}>
          <Box sx={{ textAlign: 'center', px: 4 }}>
            <Avatar src="/assets/services/student1.jpg" sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }} />
            <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 2 }}>
              "The pilot training program was outstanding and prepared me for a professional aviation career!"
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              – John Doe, ATPL Graduate
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center', px: 4 }}>
            <Avatar src="/assets/services/student2.jpg" sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }} />
            <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 2 }}>
              "Thanks to the maintenance program, I now work with an airline as a certified aircraft engineer."
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              – Jane Smith, Maintenance Engineer
            </Typography>
          </Box>
        </Slider>
      </Box>

      <Footer />
    </Box>
  );
};

export default ServicesPage;