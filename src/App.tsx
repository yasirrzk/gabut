import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import EventDetails from './components/EventDetails';
import FAQ from './components/FAQ';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';

/**
 * Main App Component
 * Wraps the entire application with MUI ThemeProvider and CssBaseline
 */
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar />
        <Box component="main">
          <Hero />
          <About />
          <Events />
          <EventDetails />
          <FAQ />
          <Sponsors />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
