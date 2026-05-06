import { useState, type FC, type SyntheticEvent } from 'react';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  {
    question: 'Apa itu INVOFEST?',
    answer: 'INVOFEST (Informatics Vocational Festival) adalah event IT tahunan yang diselenggarakan oleh Program Studi Teknik Informatika Universitas Harkat Negeri yang mencakup berbagai kegiatan seperti seminar, kompetisi, workshop, dan talkshow.'
  },
  {
    question: 'Siapa saja yang bisa mengikuti INVOFEST?',
    answer: 'Kegiatan ini terbuka untuk mahasiswa, pelajar SMA/SMK sederajat, dan masyarakat umum sesuai dengan kategori masing-masing acara.'
  },
  {
    question: 'Kapan dan di mana INVOFEST 2025 dilaksanakan?',
    answer: 'INVOFEST 2025 akan dilaksanakan pada bulan Mei 2025 secara Hybrid (Online dan Offline di Kampus Universitas Harkat Negeri).'
  },
  {
    question: 'Berapa biaya pendaftarannya?',
    answer: 'Biaya pendaftaran bervariasi tergantung pada jenis kegiatan yang diikuti. Informasi detail mengenai biaya dapat dilihat pada halaman detail masing-masing acara.'
  }
];

/**
 * FAQ section using MUI Accordion
 */
const FAQ: FC = () => {
  const [expanded, setExpanded] = useState<string | false>('panel0');

  const handleChange = (panel: string) => (_event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box component="section" sx={{ py: 12, backgroundColor: 'white' }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography variant="h2" sx={{ color: 'primary.main', mb: 2, textTransform: 'uppercase' }}>
            Frequently Asked Questions
          </Typography>
          <Box sx={{ width: 80, height: 6, bgcolor: 'secondary.main', mx: 'auto', borderRadius: 3 }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {faqs.map((faq, index) => (
            <Accordion 
              key={index} 
              expanded={expanded === `panel${index}`} 
              onChange={handleChange(`panel${index}`)}
              elevation={0}
              sx={{
                border: '1px solid #f1f5f9',
                borderRadius: '24px !important',
                overflow: 'hidden',
                '&:before': { display: 'none' },
                '&.Mui-expanded': {
                  boxShadow: 4,
                  borderColor: 'primary.main',
                },
              }}
            >
              <AccordionSummary 
                expandIcon={<ExpandMoreIcon sx={{ color: expanded === `panel${index}` ? 'white' : 'primary.main' }} />}
                sx={{
                  bgcolor: expanded === `panel${index}` ? 'primary.main' : 'rgba(248, 250, 252, 0.8)',
                  color: expanded === `panel${index}` ? 'white' : 'primary.main',
                  px: 4,
                  py: 1,
                  transition: 'all 0.3s ease',
                }}
              >
                <Typography sx={{ fontWeight: 900, fontSize: '1.125rem' }}>{faq.question}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ p: 4, bgcolor: 'white' }}>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FAQ;
