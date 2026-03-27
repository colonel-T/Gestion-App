// src/pages/ContactPage.tsx
import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Grid, MenuItem, Paper, Avatar } from '@mui/material';
import Footer from '../components/Footer';
import HomeHeader from '../components/HomeHeader';
import AfricaMap from '../components/AfricaMap';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const africanCountries = [
  'Nigeria', 'Kenya', 'Ghana', 'South Africa', 'Ethiopia',
  'Uganda', 'Tanzania', 'Senegal', 'Ivory Coast', 'Cameroon', 'Algeria'
];

const testimonials = [
  { name: 'Amina', country: 'Nigeria', text: 'Training here changed my life!', img: '/assets/testimonials/amina.jpg' },
  { name: 'Kwame', country: 'Ghana', text: 'Professional instructors and hands-on training.', img: '/assets/testimonials/kwame.jpg' },
  { name: 'Fatou', country: 'Senegal', text: 'I finally realized my dream of becoming a pilot.', img: '/assets/testimonials/fatou.jpg' },
];

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', program: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    alert('Thank you for contacting us! We will get back to you shortly.');
    setForm({ name: '', email: '', phone: '', country: '', program: '' });
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <Box>
      <HomeHeader />

      {/* Hero Section */}
      <Box
        sx={{
          height: { xs: 400, md: 500 },
          backgroundImage: 'url(/assets/contact/banner.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.4)' }} />
        <Typography variant="h2" sx={{ position: 'relative', zIndex: 2 }}>
          Join Us From Anywhere in Africa
        </Typography>
      </Box>

      {/* Interactive Map */}
      <AfricaMap />

      {/* Contact Form */}
      <Box sx={{ py: 8, px: { xs: 2, md: 10 } }}>
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Contact Us
        </Typography>

        <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Name */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              {/* Email */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField
                  label="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  fullWidth
                  required
                  type="email"
                />
              </Grid>

              {/* Phone */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField
                  label="Phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              {/* Country */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField
                  select
                  label="Country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  {africanCountries.map((country) => (
                    <MenuItem key={country} value={country}>{country}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Program */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField
                  label="Program Interested In"
                  name="program"
                  value={form.program}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              {/* Submit Button */}
              <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
                <Button type="submit" variant="contained" color="primary">
                  Submit
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Box>

      {/* Location / Map */}
      <Box sx={{ py: 8, px: { xs: 2, md: 10 } }}>
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Our Location
        </Typography>
        <Box sx={{ width: '100%', height: 400 }}>
          <iframe
            title="School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.123456789!2d3.123456!3d6.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8abcd123456%3A0xabcdef1234567890!2sIRDSM%20Aviation!5e0!3m2!1sen!2sng!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </Box>
      </Box>

      {/* African Countries Invitation */}
      <Box sx={{ py: 8, px: { xs: 2, md: 10 }, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Welcoming Students from Across Africa
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, mt: 4 }}>
          {africanCountries.map((country) => (
            <Paper key={country} sx={{ p: 1, px: 2, borderRadius: 1, bgcolor: 'primary.main', color: '#fff' }}>
              {country}
            </Paper>
          ))}
        </Box>
      </Box>

      {/* Testimonials Carousel */}
      <Box sx={{ py: 8, px: { xs: 2, md: 10 } }}>
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ mb: 4 }}>
          What Our Students Say
        </Typography>
        <Slider {...sliderSettings}>
          {testimonials.map((testi) => (
            <Paper key={testi.name} sx={{ p: 4, textAlign: 'center', mx: 2 }}>
              <Avatar src={testi.img} alt={testi.name} sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }} />
              <Typography variant="h6">{testi.name} - {testi.country}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>{testi.text}</Typography>
            </Paper>
          ))}
        </Slider>
      </Box>

      <Footer />
    </Box>
  );
};

export default ContactPage;