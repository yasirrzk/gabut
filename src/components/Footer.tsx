import type { FC } from 'react';
import { Box, Container, Typography, Grid, Stack, IconButton, Link, Divider } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

/**
 * Footer component using MUI components
 */
const Footer: FC = () => {
  return (
    <Box component="footer" sx={{ pt: 12, pb: 6, backgroundColor: 'white', borderTop: '1px solid #f1f5f9' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} sx={{ mb: 10 }}>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ fontWeight: 900, color: 'primary.main', mb: 3, tracking: '-0.05em' }}>
              INVOFEST<Box component="span" sx={{ color: 'secondary.main' }}>2025</Box>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.8, maxWidth: 300 }}>
              Informatics Vocational Festival. Beyond Limits, Beyond Intelligence. Empowering the digital generation.
            </Typography>
            <Stack direction="row" spacing={1}>
              {[
                { icon: <InstagramIcon />, label: 'Instagram' },
                { icon: <FacebookIcon />, label: 'Facebook' },
                { icon: <YouTubeIcon />, label: 'YouTube' },
                { icon: <LinkedInIcon />, label: 'LinkedIn' },
              ].map((social) => (
                <IconButton 
                  key={social.label} 
                  size="small"
                  sx={{ 
                    bgcolor: '#f8fafc', 
                    '&:hover': { bgcolor: 'primary.main', color: 'white' } 
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>
          
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 4, color: 'primary.main' }}>Navigation</Typography>
            <Stack spacing={2}>
              {['Beranda', 'Competition', 'Seminar', 'Workshop'].map((item) => (
                <Link key={item} href="#" underline="none" sx={{ color: 'text.secondary', fontWeight: 600, '&:hover': { color: 'primary.main' } }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>
          
          <Grid item xs={6} md={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 4, color: 'primary.main' }}>Contact Us</Typography>
            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', display: 'block', mb: 0.5 }}>ADDRESS</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>Jl. Raya Universitas No. 1, Kota Harkat, Indonesia</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', display: 'block', mb: 0.5 }}>EMAIL</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>info@invofest-harkatnegeri.com</Typography>
              </Box>
            </Stack>
          </Grid>
          
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 4, color: 'primary.main' }}>Organized By</Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ width: 64, height: 64, bgcolor: '#f1f5f9', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#cbd5e1' }}>LOGO</Box>
              <Typography variant="caption" sx={{ fontWeight: 900, color: 'primary.main', lineHeight: 1.2 }}>
                HARKAT NEGERI <br /> UNIVERSITY
              </Typography>
            </Stack>
          </Grid>
        </Grid>
        
        <Divider sx={{ mb: 4 }} />
        
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: '0.05em' }}>
            © 2025 INVOFEST. ALL RIGHTS RESERVED.
          </Typography>
          <Stack direction="row" spacing={4}>
            <Link href="#" underline="none" sx={{ variant: 'caption', fontWeight: 700, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Privacy Policy</Link>
            <Link href="#" underline="none" sx={{ variant: 'caption', fontWeight: 700, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>Terms of Service</Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
