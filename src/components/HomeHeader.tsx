import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { motion, AnimatePresence } from 'framer-motion';

const HomeHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: 'blur(12px)',
          background: scrolled
            ? 'rgba(10,25,41,0.85)'
            : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>

          {/* LOGO */}
          <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', color: '#fff', textDecoration: 'none' }}>
            <img src="/assets/images/logo.png" style={{ height: 40 }} alt="IRDSM Aviation"/>
          </Box>

          {/* DESKTOP */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, alignItems: 'center' }}>

            <NavItem to="/" active={isActive('/')} label="Home" />

            {/* MEGA MENU TRIGGER */}
            <Box
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              sx={{ position: 'relative' }}
            >
              <NavItem label="Formations" to="/formations"/>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      position: 'absolute',
                      top: '60px',
                      left: '-150px',
                      width: 400,
                      background: 'rgba(255,255,255,0.05)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: 12,
                      padding: 20,
                    }}
                  >
                    <MegaItem title="Pilot Training" link="/formation/pilote" />
                    <MegaItem title="Cabin Crew" link="/formation/cabin" />
                    <MegaItem title="Maintenance" link="/formation/maintenance" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>

            <NavItem to="/services" active={isActive('/services')} label="Services" />
            <NavItem to="/contact" active={isActive('/contact')} label="Contact" />
            <NavItem to="/inscription" active={isActive('/inscription')} label="Inscription" />


            {/* CTA */}
            <Button
              component={Link}
              to="/login"
              sx={{
                background: 'linear-gradient(45deg,#00c8e6,#007ea7)',
                color: '#fff',
                px: 3,
                borderRadius: '20px',
                fontWeight: 600,
                '&:hover': { transform: 'scale(1.05)' },
              }}
            >
              Login
            </Button>

          </Box>

          {/* MOBILE BUTTON */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, color: '#fff' }}
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon />
          </IconButton>

        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <List>
            {['/', '/formations', '/services', '/contact'].map((path, i) => (
              <ListItem key={i} component={Link} to={path}>
                {path.replace('/', '') || 'Home'}
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

/* NAV ITEM */
const NavItem = ({ to, label, active }: any) => (
  <Button
    component={to ? Link : 'button'}
    to={to}
    sx={{
      color: active ? '#00c8e6' : '#fff',
      position: 'relative',
      fontWeight: 500,
      '&::after': {
        content: '""',
        position: 'absolute',
        width: active ? '100%' : '0%',
        height: '2px',
        bottom: 0,
        left: 0,
        background: '#00c8e6',
        transition: '0.3s',
      },
      '&:hover::after': {
        width: '100%',
      },
    }}
  >
    {label}
  </Button>
);

/* MEGA ITEM */
const MegaItem = ({ title, link }: any) => (
  <Box
    component={Link}
    to={link}
    sx={{
      display: 'block',
      p: 2,
      borderRadius: 2,
      color: '#fff',
      textDecoration: 'none',
      '&:hover': {
        background: 'rgba(255,255,255,0.1)',
      },
    }}
  >
    {title}
  </Box>
);

export default HomeHeader;