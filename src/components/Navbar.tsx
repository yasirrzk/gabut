import { useState, useEffect, type FC } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Container, 
  Box, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText,
  useTheme,
  useMediaQuery 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

/**
 * Navbar component for INVOFEST 2025
 * Uses MUI AppBar and responsive Drawer
 */
const Navbar: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Competition', href: '#competition' },
    { name: 'Seminar', href: '#seminar' },
    { name: 'Workshop', href: '#workshop' },
    { name: 'Talkshow', href: '#talkshow' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          boxShadow: isScrolled ? theme.shadows[4] : 'none',
          transition: theme.transitions.create(['background-color', 'padding', 'box-shadow'], {
            duration: theme.transitions.duration.standard,
          }),
          paddingY: isScrolled ? 0.5 : 1,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 900, 
                color: isScrolled ? 'primary.main' : 'white',
                letterSpacing: '-0.05em' 
              }}
            >
              INVOFEST<Box component="span" sx={{ color: 'secondary.main' }}>2025</Box>
            </Typography>

            {isMobile ? (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ color: isScrolled ? 'primary.main' : 'white' }}
              >
                <MenuIcon />
              </IconButton>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {navLinks.map((link) => (
                  <Typography
                    key={link.name}
                    component="a"
                    href={link.href}
                    sx={{
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: isScrolled ? 'text.primary' : 'rgba(255, 255, 255, 0.9)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      '&:hover': {
                        color: isScrolled ? 'primary.main' : 'white',
                      },
                    }}
                  >
                    {link.name}
                  </Typography>
                ))}
                <Button 
                  variant="contained" 
                  color="secondary" 
                  sx={{ borderRadius: 2 }}
                >
                  DAFTAR SEKARANG
                </Button>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          '& .MuiDrawer-paper': { width: '100%', maxWidth: 300, padding: 2 },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItem 
              key={link.name} 
              component="a" 
              href={link.href}
              onClick={handleDrawerToggle}
              sx={{ color: 'text.primary', textDecoration: 'none' }}
            >
              <ListItemText 
                primary={link.name} 
                primaryTypographyProps={{ fontWeight: 700 }}
              />
            </ListItem>
          ))}
          <ListItem sx={{ mt: 2 }}>
            <Button variant="contained" color="secondary" fullWidth>
              DAFTAR SEKARANG
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
