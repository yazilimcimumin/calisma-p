import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Paper
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import QuizIcon from '@mui/icons-material/Quiz';
import AnalyticsIcon from '@mui/icons-material/Analytics';

const Home = () => {
  const features = [
    {
      icon: <QuizIcon fontSize="large" color="primary" />,
      title: 'Yapay Zeka ile Soru Üretimi',
      description: 'Seviye ve konu seçerek saniyeler içinde kaliteli sorular oluşturun. Çoktan seçmeli, boşluk doldurma, açık uçlu ve daha fazlası.'
    },
    {
      icon: <PictureAsPdfIcon fontSize="large" color="primary" />,
      title: 'PDF/Görsel Tarama',
      description: 'Mevcut sınav kağıtlarını yükleyin, yapay zeka soruları ve cevapları otomatik olarak ayıklasın.'
    },
    {
      icon: <SchoolIcon fontSize="large" color="primary" />,
      title: 'Çözüm ve Analiz',
      description: 'Öğrenciler sınavları çevrimiçi çözebilir, anında geri bildirim alabilir ve gelişim analizlerine ulaşabilir.'
    },
    {
      icon: <AnalyticsIcon fontSize="large" color="primary" />,
      title: 'Detaylı Raporlama',
      description: 'Öğrenci performansını takip edin, güçlü ve zayıf yönleri tespit edin, kişiselleştirilmiş öneriler alın.'
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper 
        sx={{ 
          position: 'relative', 
          backgroundColor: 'grey.800', 
          color: '#fff', 
          mb: 4, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundImage: 'url(https://source.unsplash.com/random?classroom)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            left: 0,
            backgroundColor: 'rgba(0,0,0,.5)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Grid container>
            <Grid item md={8} xs={12}>
              <Box
                sx={{
                  py: { xs: 6, md: 12 },
                  pr: { md: 0 },
                }}
              >
                <Typography component="h1" variant="h3" color="inherit" gutterBottom>
                  Akıllı Yazılı Hazırlayıcı
                </Typography>
                <Typography variant="h5" color="inherit" paragraph>
                  Yapay zeka destekli sınav hazırlama ve çözme platformu. Öğretmenler için zaman tasarrufu, öğrenciler için etkili öğrenme.
                </Typography>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  sx={{ mt: 4 }}
                >
                  <Button 
                    variant="contained" 
                    size="large" 
                    component={RouterLink} 
                    to="/register"
                  >
                    Hemen Başla
                  </Button>
                  <Button 
                    variant="outlined" 
                    size="large" 
                    color="inherit" 
                    component={RouterLink} 
                    to="/#features"
                  >
                    Özellikler
                  </Button>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Paper>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }} id="features">
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Özellikler
        </Typography>
        <Typography variant="subtitle1" align="center" color="text.secondary" paragraph sx={{ mb: 6 }}>
          Akıllı Yazılı Hazırlayıcı ile sınav hazırlama ve değerlendirme süreçlerinizi kolaylaştırın.
        </Typography>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} sm={6} md={3}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6,
                  }
                }}
              >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
                  {feature.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h3" align="center">
                    {feature.title}
                  </Typography>
                  <Typography align="center">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How It Works Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" align="center" gutterBottom>
            Nasıl Çalışır?
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" paragraph sx={{ mb: 6 }}>
            Üç basit adımda sınav hazırlama ve çözme deneyiminizi dönüştürün.
          </Typography>
          
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h2" color="primary" gutterBottom>1</Typography>
                <Typography variant="h6" gutterBottom>Seviye ve Konu Seçin</Typography>
                <Typography>
                  Ortaokul, lise veya üniversite seviyesinde, istediğiniz konuda sınav oluşturun.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h2" color="primary" gutterBottom>2</Typography>
                <Typography variant="h6" gutterBottom>Yapay Zeka Soruları Oluştursun</Typography>
                <Typography>
                  Sistemimiz saniyeler içinde kaliteli sorular ve cevap anahtarı oluşturur.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h2" color="primary" gutterBottom>3</Typography>
                <Typography variant="h6" gutterBottom>Sınavı Paylaşın veya Çözün</Typography>
                <Typography>
                  Sınavı PDF olarak indirin veya öğrencilerinizle paylaşın, anında analiz alın.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Call to Action */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Hemen Ücretsiz Başlayın
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Kayıt olun ve yapay zeka destekli sınav hazırlama deneyimini keşfedin.
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          component={RouterLink} 
          to="/register"
          sx={{ mt: 2 }}
        >
          Ücretsiz Hesap Oluştur
        </Button>
      </Container>
    </Box>
  );
};

export default Home;
