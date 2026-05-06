import type { FC } from 'react';
import { Box, Container, Typography, Grid, Button, Skeleton } from '@mui/material';

const sponsors = Array(8).fill(null);

/**
 * Sponsors section with a CTA banner using MUI components
 */
const Sponsors: FC = () => {
  return (
    <Box component="section" sx={{ py: 12, backgroundColor: '#f8fafc', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 12 }}>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'text.secondary', 
              fontWeight: 800, 
              letterSpacing: '0.4em', 
              textTransform: 'uppercase',
              display: 'block',
              mb: 6
            }}
          >
            Sponsors & Partners
          </Typography>
          
          <Grid container spacing={6} justifyContent="center" alignItems="center" sx={{ opacity: 0.4 }}>
            {sponsors.map((_, index) => (
              <Grid item key={index}>
                <Skeleton variant="rectangular" width={120} height={40} sx={{ borderRadius: 2 }} />
              </Grid>
            ))}
          </Grid>
        </Box>
        
        <Box 
          sx={{ 
            mt: 12, 
            bgcolor: 'primary.main', 
            borderRadius: 12, 
            p: { xs: 6, md: 10 }, 
            color: 'white', 
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 10,
          }}
        >
          <Box sx={{ position: 'absolute', top: 0, right: 0, width: 300, height: 300, background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)', filter: 'blur(50px)' }} />
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 3, position: 'relative', zIndex: 1 }}>
            Siap Bergabung dengan <br /> INVOFEST 2025?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 6, maxWidth: 700, mx: 'auto', fontSize: '1.125rem', position: 'relative', zIndex: 1 }}>
            Jangan lewatkan kesempatan untuk menjadi bagian dari festival IT terbesar tahun ini. Daftar sekarang dan mulai inovasimu!
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'center', gap: 2, position: 'relative', zIndex: 1 }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              sx={{ px: 6, py: 2, borderRadius: 4, fontWeight: 900 }}
            >
              Daftar Sekarang
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ 
                px: 6, py: 2, borderRadius: 4, fontWeight: 900, color: 'white', borderColor: 'rgba(255, 255, 255, 0.3)',
                '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255, 255, 255, 0.1)' }
              }}
            >
              Download Booklet
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Sponsors;
