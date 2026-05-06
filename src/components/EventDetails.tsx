import type { FC } from 'react';
import { Box, Container, Typography, Grid, Button, Paper, Avatar, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * Event Details section using MUI components
 */
const EventDetails: FC = () => {
  return (
    <Box sx={{ backgroundColor: 'white' }}>
      {/* Seminar Section */}
      <Box component="section" id="seminar" sx={{ py: { xs: 10, md: 15 }, borderBottom: '1px solid #f1f5f9' }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={10}
                sx={{ 
                  bgcolor: 'primary.main', 
                  color: 'white', 
                  p: { xs: 6, md: 8 }, 
                  borderRadius: 12, 
                  position: 'relative', 
                  overflow: 'hidden' 
                }}
              >
                <Box sx={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200, background: 'radial-gradient(circle, rgba(96, 165, 250, 0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
                <Typography variant="overline" sx={{ color: 'rgba(255, 255, 255, 0.6)', fontWeight: 700, letterSpacing: '0.2em' }}>Event Highlight</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 4, mt: 1 }}>IT Seminar</Typography>
                <Typography variant="h5" sx={{ mb: 6, color: 'rgba(255, 255, 255, 0.9)', fontStyle: 'italic', fontWeight: 500 }}>
                  "Navigating the Future of AI: Opportunities and Challenges in 2025"
                </Typography>
                <Stack 
                  direction="row" 
                  spacing={3} 
                  alignItems="center" 
                  sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.05)', borderRadius: 5, border: '1px solid rgba(255, 255, 255, 0.1)', mb: 6 }}
                >
                  <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56, fontWeight: 800 }}>JD</Avatar>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>John Doe</Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>Senior AI Engineer at TechGlobal</Typography>
                  </Box>
                </Stack>
                <Button variant="contained" color="secondary" size="large" fullWidth sx={{ py: 2, borderRadius: 4 }}>
                  Daftar Seminar
                </Button>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 900, mb: 4 }}>Eksplorasi Masa Depan Teknologi</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 6, fontSize: '1.125rem', lineHeight: 1.8 }}>
                Seminar IT INVOFEST menghadirkan pembicara-pembicara ahli yang akan mengupas tuntas perkembangan teknologi terkini. Dapatkan wawasan mendalam tentang bagaimana AI mengubah lanskap industri dan cara kita bekerja.
              </Typography>
              <Stack spacing={2} sx={{ mb: 6 }}>
                {['Sertifikat Digital', 'Materi Seminar', 'Sesi Tanya Jawab', 'Networking'].map((item) => (
                  <Stack key={item} direction="row" spacing={2} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#22c55e' }} />
                    <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>{item}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Competition Section */}
      <Box component="section" id="competition" sx={{ py: { xs: 10, md: 15 }, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center" direction={{ xs: 'column-reverse', md: 'row' }}>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 900, mb: 4 }}>Asah Kemampuan, Raih Prestasi</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 6, fontSize: '1.125rem', lineHeight: 1.8 }}>
                Kompetisi IT INVOFEST dirancang untuk menantang kreativitas dan kemampuan teknis mahasiswa seluruh Indonesia. Buktikan bahwa tim Anda adalah yang terbaik dalam membangun solusi digital inovatif.
              </Typography>
              <Stack spacing={3}>
                {[
                  { label: 'Web Development', num: '01' },
                  { label: 'Mobile Development', num: '02' },
                  { label: 'UI/UX Design', num: '03' }
                ].map((item) => (
                  <Paper key={item.num} elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: 'primary.light', color: 'primary.main', borderRadius: 3, display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 900 }}>
                      {item.num}
                    </Box>
                    <Typography sx={{ fontWeight: 800, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem' }}>{item.label}</Typography>
                  </Paper>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={10}
                sx={{ 
                  bgcolor: 'secondary.main', 
                  color: 'white', 
                  p: { xs: 6, md: 8 }, 
                  borderRadius: 12, 
                  position: 'relative', 
                  overflow: 'hidden',
                  transform: { md: 'rotate(2deg)' }
                }}
              >
                <Box sx={{ position: 'absolute', bottom: 0, left: 0, width: 200, height: 200, background: 'radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
                <Typography variant="overline" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontWeight: 700, letterSpacing: '0.2em' }}>Event Highlight</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 4, mt: 1 }}>IT Competition</Typography>
                <Typography variant="body1" sx={{ mb: 6, color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.125rem' }}>
                  Tunjukkan bakatmu dalam kompetisi tingkat nasional.
                </Typography>
                <Grid container spacing={2} sx={{ mb: 6 }}>
                  <Grid item xs={6}>
                    <Box sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 5, border: '1px solid rgba(255, 255, 255, 0.2)', textAlign: 'center' }}>
                      <Typography variant="h5" sx={{ fontWeight: 900 }}>Rp 10jt+</Typography>
                      <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 700 }}>Total Hadiah</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 5, border: '1px solid rgba(255, 255, 255, 0.2)', textAlign: 'center' }}>
                      <Typography variant="h5" sx={{ fontWeight: 900 }}>2025</Typography>
                      <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 700 }}>National Event</Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Button variant="contained" sx={{ bgcolor: 'white', color: 'secondary.main', py: 2, borderRadius: 4, '&:hover': { bgcolor: '#fff5f0' } }} fullWidth size="large">
                  Daftar Kompetisi
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default EventDetails;
