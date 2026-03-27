import React from 'react';
import { Box, Typography, Button, Paper, Grid } from '@mui/material';
//import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Footer from '../components/Footer';
import HomeHeader from '../components/HomeHeader';

interface Formation {
  img: string;
  title: string;
  desc: string;
  duree: string;
  parcoursLink?: string;
  inscriptionLink: string;
  showParcoursBtn?: boolean;
}

const formations: Formation[] = [
  { img: '/assets/formations/bg.jpg', title: 'ATPL', desc: 'Airline Transport Pilot License : Highest European pilot qualification for airplanes or helicopters. It is mandatory to become the captain of an aircraft certified under CS-25 regulations operating in public passenger or cargo transport. ✈️', duree: '12 months', parcoursLink: '/program-pilote', inscriptionLink: '/inscription', showParcoursBtn: true },
  { img: '/assets/formations/ate.jpeg', title: 'ATE', desc: 'The Technical Operations Agent : Plays a key role in the smooth running of flight operations. They prepare and plan operations, handle passengers and cargo, coordinate ground handling services, and manage crew scheduling. It is an exciting profession, rich in responsibility and variety, where each day brings new challenges. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/MD.png', title: 'MD', desc: 'Dangerous Goods : Design and implementation within the company of safety procedures and regulations related to the handling and transportation of dangerous goods. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/ha.jpeg', title: 'HTA', desc: 'light Attendant / Cabin Crew : Flight attendants are the welcoming faces of airlines. From the moment passengers board, they ensure their safety and the smooth operation of the flight. In the cabin, they assist travelers, respond to their needs, provide information, and make sure they remain comfortable from takeoff to landing. It is a profession where service, vigilance, and a smile are always essential. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/fret.jpg', title: 'Cargo Handling', desc: 'Freight and logistics : The Air Cargo Agent is responsible for managing the transportation of goods at the airport. They advise clients, organize shipments, handle customs formalities, and monitor each stage of the delivery process. It is a profession where organization, precision, and responsiveness are essential to ensure that every shipment reaches its destination safely. ✈️📦', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/aie.jpg', title: 'Import/Export Agent', desc: 'Import/Export Agent : Ensure the management and logistical coordination of orders to support the company’s operations and guarantee that each process runs efficiently. A role where organization, foresight, and precision make a difference every day. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/sc.jpg', title: 'Load Control Officer', desc: 'Supervision of the physical loading operations and the execution of an aircraft’s load plan. ✈️📦', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/ata.jpg', title: 'Air Traffic Agent', desc: 'Plans the loading and unloading according to the flight’s weight and balance specifications. Prepares the documents for the captain and the flight file. Also supervises the various ground personnel, passenger boarding and disembarkation, refueling, catering, and all other essential services required for the aircraft’s departure. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/pv.jpg', title: 'Onboard Sales', desc: 'Responsible for handling flight bookings and ticket sales for customers, either at a travel agency or directly for an airline. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/bg.jpg', title: 'Ground Handling Agent', desc: 'The airport ground handling agent is part of an airline’s commercial services. They work at passenger service counters at the airport, assisting departing passengers (check-in), arriving passengers (disembarkation), or connecting passengers (transit). ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/apa.jpg', title: 'Ramp Agent', desc: 'The airport ramp agent is responsible for all ramp operations. As soon as an aircraft lands, they take action and guide it during ground maneuvers. They park the aircraft, place the chocks, and handle the loading and unloading of baggage. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/mta.jpg', title: 'Aircraft Handler', desc: 'The aviation handler is responsible for operating aircraft protection and securing equipment, and ensures the safety of personnel and equipment in the aircraft movement areas. ✈️', duree: '12 months', inscriptionLink: '/inscription' },
  { img: '/assets/formations/aea.jpeg', title: 'Aircraft Maintenance Agent', desc: 'Between flights, they perform a full interior cleaning of the aircraft and a quick cleaning during a stopover. They check that nothing is missing (cleaning supplies, etc.) and restock items if necessary. ✈️🧹', duree: '12 months', inscriptionLink: '/inscription' },
  {
      img: '/assets/formations/aviation-final.jpg', // choose a hero-style aviation image
      title: 'Ready for Takeoff?',
      desc: 'Join our aviation programs and launch your career in the skies! Whether you aim to become a pilot, cabin crew, or ground operations specialist, we provide the training, skills, and support to help you succeed. Your future in aviation starts here. ✈️🚀',
      inscriptionLink: '/inscription',
      duree: '12 months'
  }
];

const FormationPage: React.FC = () => {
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
    <Box>
      {/* Header */}
      <HomeHeader />

      {/* Slider */}
<Box
  sx={{
    height: { xs: 700, md: 700 },
    backgroundImage: 'url(/assets/formations/ata.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  }}
>
  {/* Overlay */}
  <Box
    sx={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      bgcolor: 'rgba(0,0,0,0.4)',
      zIndex: 1, // Make sure overlay is below text
    }}
  />

  {/* Text */}
  <Typography
    variant="h1"
    sx={{
      position: 'relative',
      zIndex: 2, // Text above overlay
      color: '#fff',
    }}
  >
    Our Formations
  </Typography>
</Box>

      {/* Formations Section */}
      <Box sx={{ py: 8, px: { xs: 2, md: 8 } }}>
        <Typography variant="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          What We Do
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {formations.map((formation, idx) => (
                <Grid
                  sx={{
                    width: { xs: '100%', md: '45%' },
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
              <Paper
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={formation.img}
                  alt={formation.title}
                  sx={{ width: '100%', height: 180, objectFit: 'cover' }}
                />
                <Box sx={{ p: 2, flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {formation.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#333' }}>
                    {formation.desc}
                  </Typography>
                </Box>
                <Box sx={{ p: 2, borderTop: '1px solid #f1f1f1', display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'red' }}>
                    ⏱ Duration: {formation.duree}
                  </Typography>
                  {formation.showParcoursBtn && (
                    <Button href={formation.parcoursLink} size="small" variant="contained" color="secondary">
                      Parcours
                    </Button>
                  )}
                  <Button href={formation.inscriptionLink} size="small" variant="outlined">
                    Inscription
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default FormationPage;