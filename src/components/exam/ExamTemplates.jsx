import React from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box
} from '@mui/material';
import { motion } from 'framer-motion';

// Sınav şablonları
const examTemplates = [
  {
    id: 'classic',
    title: 'Klasik Sınav',
    description: 'Standart çoktan seçmeli ve doğru/yanlış soruları içeren geleneksel sınav formatı.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: ['çoktan_seçmeli', 'doğru_yanlış'],
    layout: 'standard',
    color: 'primary'
  },
  {
    id: 'advanced',
    title: 'Gelişmiş Sınav',
    description: 'Çoktan seçmeli, doğru/yanlış ve boşluk doldurma soruları içeren kapsamlı sınav.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: ['çoktan_seçmeli', 'doğru_yanlış', 'boşluk_doldurma'],
    layout: 'standard',
    color: 'secondary'
  },
  {
    id: 'comprehensive',
    title: 'Kapsamlı Değerlendirme',
    description: 'Tüm soru tiplerini içeren, detaylı bir değerlendirme sınavı.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: ['çoktan_seçmeli', 'doğru_yanlış', 'boşluk_doldurma', 'açık_uçlu'],
    layout: 'comprehensive',
    color: 'success'
  },
  {
    id: 'quiz',
    title: 'Hızlı Quiz',
    description: 'Kısa sürede tamamlanabilecek, çoktan seçmeli sorulardan oluşan quiz.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: ['çoktan_seçmeli'],
    layout: 'compact',
    color: 'warning'
  },
  {
    id: 'essay',
    title: 'Yazılı Sınav',
    description: 'Açık uçlu ve boşluk doldurma sorularından oluşan yazılı sınav formatı.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: ['açık_uçlu', 'boşluk_doldurma'],
    layout: 'essay',
    color: 'info'
  },
  {
    id: 'custom',
    title: 'Özel Sınav',
    description: 'Tamamen özelleştirilebilir sınav formatı. İstediğiniz soru tiplerini seçin.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    questionTypes: [],
    layout: 'custom',
    color: 'default'
  }
];

// Şablon kartı bileşeni
const TemplateCard = ({ template, onSelect, selected }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          border: selected ? 3 : 0,
          borderColor: selected ? `${template.color}.main` : 'transparent',
          boxShadow: selected ? 8 : 2
        }}
      >
        <CardMedia
          component="img"
          height="140"
          image={template.image}
          alt={template.title}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h5" component="h2">
            {template.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {template.description}
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Button 
              variant={selected ? "contained" : "outlined"} 
              color={template.color}
              onClick={() => onSelect(template)}
              fullWidth
            >
              {selected ? "Seçildi" : "Seç"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Ana bileşen
const ExamTemplates = ({ onSelectTemplate, selectedTemplate }) => {
  return (
    <Box sx={{ my: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Sınav Şablonu Seçin
      </Typography>
      <Grid container spacing={4}>
        {examTemplates.map((template) => (
          <Grid item key={template.id} xs={12} sm={6} md={4}>
            <TemplateCard 
              template={template} 
              onSelect={onSelectTemplate} 
              selected={selectedTemplate?.id === template.id}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ExamTemplates;
