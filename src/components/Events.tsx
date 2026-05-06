import type { FC } from 'react';
import { Box, Container, Typography, Grid, Paper, IconButton } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ConstructionIcon from '@mui/icons-material/Construction';
import ForumIcon from '@mui/icons-material/Forum';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const events = [
  {
    title: 'IT Seminar',
    description: 'Wawasan terkini seputar tren teknologi masa depan dari para pakar industri terkemuka.',
    icon: <MicIcon />,
    color: '#3b82f6',
    id: 'seminar'
  },
  {
    title: 'IT Competition',
    description: 'Uji kemampuan coding dan problem-solving Anda dalam kompetisi tingkat nasional.',
    icon: <EmojiEventsIcon />,
    color: '#f97316',
    id: 'competition'
  },
  {
    title: 'IT Workshop',
    description: 'Pelajari skill teknis baru secara mendalam melalui sesi praktis bersama mentor ahli.',
    icon: <ConstructionIcon />,
    color: '#22c55e',
    id: 'workshop'
  },
  {
    title: 'IT Talkshow',
    description: 'Diskusi interaktif seputar karir dan dunia kerja di industri IT modern.',
    icon: <ForumIcon />,
    color: '#a855f7',
    id: 'talkshow'
  }
];

/**
 * Events Highlight component
 * Uses MUI Paper for cards with custom sx styling
 */
const Events: FC = () => {
  return (
    <Box component="section" sx={{ py: 12, backgroundColor: '#f1f5f9' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography variant="h2" sx={{ color: 'primary.main', mb: 2, textTransform: 'uppercase' }}>
            Highlight Acara
          </Typography>
          <Box sx={{ width: 80, height: 6, bgcolor: 'secondary.main', mx: 'auto', borderRadius: 3 }} />
        </Box>
        
        <Grid container spacing={4}>
          {events.map((event, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  height: '100%',
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    borderColor: event.color,
                  },
                }}
              >
                <Box 
                  sx={{ 
                    width: 64, 
                    height: 64, 
                    borderRadius: 4, 
                    bgcolor: `${event.color}15`, 
                    color: event.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 4,
                  }}
                >
                  {event.icon}
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 900, mb: 2, color: 'primary.main' }}>
                  {event.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, flexGrow: 1, lineHeight: 1.6 }}>
                  {event.description}
                </Typography>
                <Box 
                  component="a" 
                  href={`#${event.id}`}
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1, 
                    color: 'primary.main', 
                    fontWeight: 900, 
                    textDecoration: 'none',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    '&:hover': { color: 'secondary.main' }
                  }}
                >
                  Info Selengkapnya
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Events;
