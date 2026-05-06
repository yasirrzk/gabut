import type { FC } from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';

/**
 * About component for INVOFEST 2025
 * Showcase event details with MUI components
 */
const About: FC = () => {
  return (
    <Box component="section" id="about" sx={{ py: { xs: 10, md: 15 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative' }}>
              <Box 
                sx={{ 
                  position: 'absolute', 
                  top: -40, 
                  left: -40, 
                  width: 120, 
                  height: 120, 
                  bgcolor: 'secondary.light', 
                  borderRadius: '50%', 
                  opacity: 0.2,
                  zIndex: 0 
                }} 
              />
              <Box 
                component="img"
                src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=800&h=600"
                alt="Invofest Event"
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  height: 'auto',
                  borderRadius: 10,
                  boxShadow: 10,
                  border: '8px solid white',
                }}
              />
              <Paper 
                elevation={6}
                sx={{
                  position: 'absolute',
                  bottom: -24,
                  right: -24,
                  bgcolor: 'primary.main',
                  color: 'white',
                  p: 4,
                  borderRadius: 6,
                  zIndex: 2,
                  display: { xs: 'none', lg: 'block' },
                }}
              >
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5 }}>2025</Typography>
                <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 700, color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.1em' }}>Edition</Typography>
              </Paper>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                color: 'secondary.main', 
                fontWeight: 900, 
                textTransform: 'uppercase', 
                letterSpacing: '0.2em', 
                mb: 2 
              }}
            >
              Tentang INVOFEST
            </Typography>
            <Typography variant="h2" sx={{ mb: 4, color: 'primary.main', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
              Informatics Vocational Festival
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.125rem', mb: 3, lineHeight: 1.7 }}>
              INVOFEST adalah ajang bergengsi tahunan yang diselenggarakan oleh Program Studi Teknik Informatika Universitas Harkat Negeri. Festival ini menjadi wadah bagi mahasiswa dan pelajar untuk mengeksplorasi potensi di bidang teknologi informasi.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.125rem', mb: 5, lineHeight: 1.7 }}>
              Dengan tema "Beyond Limits, Beyond Intelligence", kami mengajak seluruh generasi muda untuk berinovasi tanpa batas, memanfaatkan kecerdasan buatan, dan membangun masa depan digital Indonesia yang lebih cerdas.
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={6}>
                <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 900 }}>1000+</Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, textTransform: 'uppercase', color: 'text.secondary' }}>Peserta Terdaftar</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 900 }}>50+</Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, textTransform: 'uppercase', color: 'text.secondary' }}>Mitra Industri</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
