import type { FC } from 'react';
import { Box, Container, Typography, Button, Grid, Stack } from '@mui/material';

/**
 * Hero component for INVOFEST 2025
 * Using MUI Grid and Typography with sx for styling
 */
const Hero: FC = () => {
  return (
    <Box 
      component="section" 
      id="home"
      sx={{
        position: 'relative',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 100%)',
        color: 'white',
        pt: { xs: 15, md: 25 },
        pb: { xs: 20, md: 35 },
        overflow: 'hidden',
      }}
    >
      {/* Background patterns */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
        opacity: 0.1,
      }} />
      <Box sx={{
        position: 'absolute',
        top: -100,
        right: -100,
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Typography 
                variant="overline" 
                sx={{ 
                  fontWeight: 900, 
                  color: 'secondary.main', 
                  letterSpacing: '0.2em',
                  display: 'block',
                  mb: 2 
                }}
              >
                Informatics Vocational Festival 2025
              </Typography>
              <Typography 
                variant="h1" 
                sx={{ 
                  fontSize: { xs: '2.5rem', md: '4.5rem' },
                  lineHeight: 1.1,
                  mb: 3,
                }}
              >
                Beyond Limits, <br />
                <Box component="span" sx={{ color: '#60a5fa' }}>Beyond Intelligence</Box>
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  fontSize: '1.125rem', 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  mb: 5,
                  maxWidth: 600,
                  mx: { xs: 'auto', md: 0 }
                }}
              >
                Innovate for a Smarter Tomorrow. Inspiring and empowering the Indonesian youth to lead the digital revolution through excellence and innovation.
              </Typography>
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={2} 
                justifyContent={{ xs: 'center', md: 'flex-start' }}
              >
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large"
                  sx={{ py: 2, px: 4, borderRadius: 3 }}
                >
                  INFO SELENGKAPNYA
                </Button>
                <Button 
                  variant="outlined" 
                  sx={{ 
                    py: 2, px: 4, borderRadius: 3, color: 'white', borderColor: 'rgba(255, 255, 255, 0.3)',
                    '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                  }}
                >
                  HUBUNGI PANITIA
                </Button>
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} md={5}>
            <Box 
              component="img"
              src="https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-7001.jpg"
              alt="AI Illustration"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: 8,
                mixBlendMode: 'lighten',
                animation: 'float 6s ease-in-out infinite',
                '@keyframes float': {
                  '0%, 100%': { transform: 'translateY(0)' },
                  '50%': { transform: 'translateY(-20px)' },
                },
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Wave Divider */}
      <Box sx={{
        position: 'absolute',
        bottom: -1,
        left: 0,
        width: '100%',
        lineHeight: 0,
      }}>
        <Box 
          component="svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
          sx={{
            position: 'relative',
            display: 'block',
            width: '100%',
            height: { xs: 60, md: 120 },
            fill: '#ffffff',
          }}
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.21,103.6,115,100.89,171.2,86.47,235.44,70.05,284.18,63.39,321.39,56.44Z"></path>
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
