import React from 'react';
import { Box, Typography, Button, Grid, Paper } from '@mui/material';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';
import Footer from '../components/Footer';
import HomeHeader from '../components/HomeHeader';


const sliderImages = [
  { 
    img: '/assets/home/bg.jpg', 
    title: 'Welcome to IRDSM AVIATION', 
    desc: 'Join our aviation programs and start your career today!',
    link: '/program-pilote',
    linkText: 'Discover Programs'
  },
  { 
    img: '/assets/home/campus.jpg', 
    title: 'Our Campus', 
    desc: 'Experience the best training facilities for aviation.',
    link: '/formations',
    linkText: 'See Courses'
  },
  { 
    img: '/assets/home/books.jpg', 
    title: 'Learn with Experts', 
    desc: 'Our experienced instructors will guide you.',
    link: '/formations',
    linkText: 'Start Learning'
  }
];

const partners = [
  { name: 'CCAA', logo: '/assets/home/1.png', url: 'https://ccaa.aero/' },
  { name: 'IATA Training', logo: '/assets/home/2.png', url: 'https://www.iata.org/en/training/' },
  { name: 'Air Richelieu', logo: '/assets/home/air-richelieu.png', url: 'https://www.airrichelieu.com' },
  { name: 'YUNUS ASSUR', logo: '/assets/home/YUNUS.JPG', url: 'https://www.findglocal.com' },
  { name: 'Camair-Co', logo: '/assets/home/camairco.JPG', url: 'https://www.camair-co.cm' },
  { name: 'SAMARA UNIVERSITY', logo: '/assets/home/SAMARA.JPG', url: 'https://www.ssau.ru/' },
  { name: 'HORIZON ACADEMY', logo: '/assets/home/HORIZON.JPG', url: 'https://horizons-academy.com/' },
  { name: 'AERO PYRENEES', logo: '/assets/home/AERO.JPG', url: 'http://www.aeropyrenees.com/' },
  { name: 'ASECNA', logo: '/assets/home/ASECNA.JPG', url: 'https://www.asecna.aero/' },
  { name: 'LOMONOSOV STATE UNIVERSITY', logo: '/assets/home/LOMONOV.JPG', url: 'https://international.msu.ru/en' },
  { name: 'AIR FRANCE', logo: '/assets/home/AIRFRANCE.JPG', url: 'https://wwws.airfrance.cm/' },
  { name: 'TURKISH AIRLINE', logo: '/assets/home/TURKISH.JPG', url: 'https://www.turkishairlines.com/' }
];

const Homepage: React.FC = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    autoplay: true,
    autoplaySpeed: 5000,
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* HomeHeader */}
      <HomeHeader />

      {/* Slider */}
      <Box sx={{ position: 'relative', height: '90vh', width: '100%' }}>
        <Slider {...sliderSettings}>
          {sliderImages.map((slide, idx) => (
            <Box
              key={idx}
              sx={{
                height: '90vh',
                width: '100%',
                backgroundImage: `url(${slide.img})`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                transition: 'transform 1.5s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.02)',
                },
              }}
            >
              {/* Dark overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  bgcolor: 'rgba(0,0,0,0.35)',
                  zIndex: 1,
                }}
              />

              {/* Bottom fade overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  width: '100%',
                  height: '20%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                  zIndex: 2,
                }}
              />

              {/* Perfectly centered text with floating animation */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 3,
                  color: '#fff',
                  maxWidth: { xs: '90%', md: '70%' },
                  px: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  animation: 'fadeInUp 1.2s ease-out, floatText 6s ease-in-out infinite',
                }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '3rem', lg: '4rem' },
                    fontWeight: 700,
                    mb: 2,
                    textShadow: '2px 2px 10px rgba(0,0,0,0.5)',
                  }}
                >
                  {slide.title}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem', lg: '1.5rem' },
                    mb: 3,
                    textShadow: '1px 1px 6px rgba(0,0,0,0.5)',
                  }}
                >
                  {slide.desc}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  href={slide.link}
                  sx={{
                    px: 5,
                    py: 1.5,
                    fontSize: { xs: '0.8rem', md: '1rem' },
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    transition: 'all 0.4s ease',
                    transform: 'translateY(0)',
                    '&:hover': {
                      transform: 'translateY(-3px) scale(1.05)',
                      backgroundColor: '#0d47a1',
                      boxShadow: '0px 6px 20px rgba(0,0,0,0.3)',
                    },
                  }}
                >
                  {slide.linkText}
                </Button>
              </Box>
            </Box>
          ))}
        </Slider>

        {/* Keyframes for fade-in and floating */}
        <style>
          {`
            @keyframes fadeInUp {
              0% { opacity: 0; transform: translateY(30px); }
              100% { opacity: 1; transform: translateY(0); }
            }

            @keyframes floatText {
              0%, 100% { transform: translate(-50%, -50%) translateY(0); }
              50% { transform: translate(-50%, -50%) translateY(-15px); }
            }
          `}
        </style>
      </Box>

{/* Welcome Section - Premium MUI 7 Version */}
<Box
  sx={{
    py: { xs: 6, md: 12 },
    px: { xs: 3, md: 8 },
    bgcolor: '#f5f6fa',
    overflow: 'hidden',
  }}
>
  <Grid container spacing={4} alignItems="center">
    {/* Description Column */}
    <Grid
      sx={{
        width: { xs: '100%', md: '45%' },
        position: 'relative',
        zIndex: 2,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: '#0d47a1',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: 1,
          mb: 2,
        }}
      >
        Who We Are
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 3,
          lineHeight: 1.2,
          fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem', lg: '3.5rem' },
        }}
      >
        IRDSM AVIATION
      </Typography>

      <Typography
        paragraph
        sx={{
          fontSize: { xs: '0.95rem', sm: '1rem', md: '1.125rem' },
          color: '#333',
          mb: 4,
          lineHeight: 1.7,
        }}
      >
        We specialize in guiding, training, and supporting aspiring aviation professionals.
        Our programs provide rigorous supervision, reliable information, and personalized follow-up
        to help students build careers that meet industry standards. Discipline, excellence, and
        professionalism are at the heart of our approach.
      </Typography>

      <Button
        variant="contained"
        color="secondary"
        href="/about"
        sx={{
          px: 6,
          py: 1.5,
          fontSize: { xs: '0.85rem', md: '1rem' },
          fontWeight: 600,
          textTransform: 'uppercase',
          boxShadow: '0px 4px 15px rgba(0,0,0,0.15)',
          transition: 'all 0.4s ease',
          '&:hover': {
            transform: 'translateY(-3px) scale(1.05)',
            boxShadow: '0px 8px 25px rgba(0,0,0,0.25)',
            backgroundColor: '#0b3c91',
          },
        }}
      >
        Learn More
      </Button>
    </Grid>
              <Grid sx={{ width: { xs: '100%', md: '50%' }, ml: { md: 1 } }}>
            <video
              src="/assets/home/preview (1) (1).mp4"
              controls
              style={{
                width: '100%',
                borderRadius: 12,
                transition: 'transform 0.5s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </Grid>
        </Grid>
      </Box>

 {/* Features Section */}
<Box sx={{ py: 8, px: 4 }}>
  <Typography variant="h2" textAlign="center" gutterBottom>
    Our Strengths
  </Typography>
  <Typography variant="body1" textAlign="center" gutterBottom sx={{ mb: 6 }}>
    We provide top-notch aviation training and facilities.
  </Typography>

  {/* Single flex container */}
 <Box
    sx={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 4,
    }}
  >
    {[
      {
        icon: '💡',
        title: 'High-Quality Training',
        desc: 'Thanks to a team made up of aeronautics experts, IRDSM-AVIATION guarantees its learners a solid training program, tailored to the realities and requirements of the professional sector (initial training and refresher courses).',
      },
      {
        icon: '🏆',
        title: 'Practical Internship',
        desc: 'Through various partnerships, IRDSM-AVIATION guarantees you training internships within companies, allowing you to better apply the knowledge you acquired during theoretical training.',
      },
      {
        icon: '👍',
        title: 'Professional Integration',
        desc: 'IRDSM-AVIATION works daily to ensure its learners, upon completion of their training, achieve concrete professional integration in the sector of their choice.',
      },
    ].map((feat, idx) => (
      <Paper
        key={idx}
        sx={{
          flex: '1 1 300px', // responsive width
          maxWidth: 300,
          minWidth: 250,
          p: 3,
          textAlign: 'center',
          borderRadius: 8,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          width: '100%',
          aspectRatio: '1 / 1', // makes box perfectly square
          '&:hover': {
            transform: 'translateY(-5px) scale(1.03)',
            boxShadow: '0px 8px 20px rgba(0,0,0,0.2)',
          },
        }}
      >
        <Typography sx={{ fontSize: 50 }}>{feat.icon}</Typography>
        <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
          {feat.title}
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          {feat.desc}
        </Typography>
      </Paper>
    ))}
  </Box>
</Box>

        {/* Partners Section */}
        <Box sx={{ py: 8, px: 4 }}>
          <Typography variant="h2" textAlign="center" gutterBottom>Our Partners</Typography>
          <Typography variant="body1" textAlign="center" gutterBottom sx={{ mb: 6 }}>
            Official partners who trust and collaborate with us.
          </Typography>

                <Grid sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
                  {partners.map((p, idx) => (
                    <Grid
                key={idx}
                sx={{
                  flex: '1 1 25%', // roughly md=3 (4 per row)
                  maxWidth: 250,
                  minWidth: 150,
                }}
              >
                <Paper
                  component="a"
                  href={p.url}
                  target="_blank"
                  sx={{
                    p: 3,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 2,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 25px rgba(0,0,0,0.15)' }
                  }}
                >
                  <Box
                    component="img"
                    src={p.logo}
                    alt={p.name}
                    sx={{
                      maxHeight: 90,
                      width: 'auto',
                      objectFit: 'contain',
                      transition: 'transform 0.3s ease',
                      '&:hover': { transform: 'scale(1.08)' }
                    }}
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

{/* Info Section */}
<Box sx={{ py: 8, px: 4 }}>
  <Typography variant="h2" textAlign="center" gutterBottom>
    Our Info
  </Typography>
  <Typography variant="body1" textAlign="center" gutterBottom sx={{ mb: 6 }}>
    Working hours, locations, and contact details.
  </Typography>

  {/* Single flex container for all cards */}
  <Box
    sx={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 4,
    }}
  >
    {/* Working Hours */}
    <Paper
      sx={{
        flex: '1 1 250px',
        p: 3,
        textAlign: 'center',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 25px rgba(0,0,0,0.15)' },
      }}
    >
      <Box component="span" sx={{ fontSize: 36, color: '#00c8e6' }}>✈️</Box>
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Working Hours</Typography>
      <Typography><strong>Monday – Friday:</strong> 08:00 – 17:00</Typography>
      <Typography><strong>Saturday:</strong> 08:00 – 14:00</Typography>
    </Paper>

    {/* Locations */}
    <Paper
      sx={{
        flex: '1 1 250px',
        p: 3,
        textAlign: 'center',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 25px rgba(0,0,0,0.15)' },
      }}
    >
      <Box component="span" sx={{ fontSize: 36, color: '#00c8e6' }}>📍</Box>
      <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>Locations</Typography>

      {/* Douala */}
      <Typography sx={{ whiteSpace: 'pre-line', mb: 1 }}>
        <strong>Douala</strong><br />
        Feu rouge Bessengue
        Immeuble Azziculé
        3ᵉ étage, porte à droite
        Zone aéronautique
      </Typography>
      <Typography
        component="a"
        href="https://www.google.com/maps/search/Feu+rouge+Bessengue+Immeuble+Azziculé"
        target="_blank"
        rel="noopener"
        sx={{ color: '#00c8e6', textDecoration: 'none', display: 'inline-block', mb: 2 }}
      >
        See on Maps
      </Typography>

      {/* Yaoundé */}
      <Typography sx={{ whiteSpace: 'pre-line', mb: 1 }}>
        <strong>Yaoundé</strong><br />
        Mballa 2
        Carrefour Jamot
        Route de l’Hôpital Jamot
      </Typography>
      <Typography
        component="a"
        href="https://www.google.com/maps/search/Carrefour+Jamot+Yaoundé"
        target="_blank"
        rel="noopener"
        sx={{ color: '#00c8e6', textDecoration: 'none' }}
      >
        See on Maps
      </Typography>
    </Paper>

    {/* Contact */}
    <Paper
      sx={{
        flex: '1 1 250px',
        p: 3,
        textAlign: 'center',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 25px rgba(0,0,0,0.15)' },
      }}
    >
      <Box component="span" sx={{ fontSize: 36, color: '#00c8e6' }}>🎧</Box>
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Contact</Typography>
      <Typography>📞 +237 691 091 566<br />📞 +237 673 528 427</Typography>
      <Typography sx={{ mt: 1 }}>
        ✉️{' '}
        <Box
          component="a"
          href="mailto:support@irdsmaviation.com"
          sx={{ color: '#00c8e6', textDecoration: 'none' }}
        >
          support@irdsmaviation.com
        </Box>
      </Typography>

      {/* Social Icons */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
        {[
          { href: 'https://www.facebook.com/irdsmaviation', iconClass: 'fab fa-facebook-f' },
          { href: 'https://www.instagram.com/irdsmaviation', iconClass: 'fab fa-instagram' },
          { href: 'https://www.tiktok.com/@irdsmaviation', iconClass: 'fab fa-tiktok' },
        ].map((social, idx) => (
          <Box
            key={idx}
            component="a"
            href={social.href}
            target="_blank"
            rel="noopener"
            sx={{
              mx: 0.5,
              width: 36,
              height: 36,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              bgcolor: '#F1F7FA',
              color: '#081621',
              transition: 'all 0.3s ease',
              '&:hover': { bgcolor: '#00c8e6', color: '#fff', transform: 'translateY(-3px)' },
            }}
          >
            <i className={social.iconClass}></i>
          </Box>
        ))}
      </Box>
    </Paper>
  </Box>
</Box>


      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default Homepage;