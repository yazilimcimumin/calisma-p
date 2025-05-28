import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Box,
  Tabs,
  Tab,
  Divider,
  Chip,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SchoolIcon from '@mui/icons-material/School';
import HistoryIcon from '@mui/icons-material/History';
import StarIcon from '@mui/icons-material/Star';
import AssignmentIcon from '@mui/icons-material/Assignment';

// UI Bileşenleri
import LoadingAnimation from '../components/ui/LoadingAnimation';
import EmptyState from '../components/ui/EmptyState';

// Tab Panel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const Dashboard = ({ user }) => {
  const [tabValue, setTabValue] = useState(0);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalExams: 0,
    completedExams: 0,
    averageScore: 0
  });

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Fetch user's exams from localStorage
  useEffect(() => {
    const fetchExams = async () => {
      try {
        setLoading(true);
        
        // localStorage'dan kaydedilen sınavları al
        const savedExams = JSON.parse(localStorage.getItem('savedExams') || '[]');
        console.log('Kaydedilen sınavlar:', savedExams);
        
        // Kullanıcıya ait sınavları filtrele (eğer userId varsa)
        const userExams = user ? savedExams.filter(exam => 
          !exam.userId || exam.userId === 'anonymous' || exam.userId === localStorage.getItem('userId')
        ) : [];

        // Calculate stats
        const completedExams = userExams.filter(exam => exam.status === 'completed');
        const totalScore = completedExams.reduce((sum, exam) => sum + (exam.score || 0), 0);
        const avgScore = completedExams.length > 0 ? totalScore / completedExams.length : 0;

        setExams(userExams);
        setStats({
          totalExams: userExams.length,
          completedExams: completedExams.length,
          averageScore: avgScore
        });
        
        // API'den de sınavları almayı dene (opsiyonel)
        try {
          const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/exams`, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          });
          
          if (response.data && response.data.exams && response.data.exams.length > 0) {
            // API'den gelen sınavları localStorage'dakilere ekle (duplikasyon kontrolü yap)
            const apiExams = response.data.exams;
            const allExams = [...userExams];
            
            apiExams.forEach(apiExam => {
              if (!allExams.some(exam => exam.id === apiExam._id || exam.id === apiExam.id)) {
                allExams.push({
                  ...apiExam,
                  id: apiExam._id || apiExam.id
                });
              }
            });
            
            setExams(allExams);
            
            // Stats'i güncelle
            const allCompletedExams = allExams.filter(exam => exam.status === 'completed');
            const allTotalScore = allCompletedExams.reduce((sum, exam) => sum + (exam.score || 0), 0);
            const allAvgScore = allCompletedExams.length > 0 ? allTotalScore / allCompletedExams.length : 0;
            
            setStats({
              totalExams: allExams.length,
              completedExams: allCompletedExams.length,
              averageScore: allAvgScore
            });
          }
        } catch (apiError) {
          console.log('API\'den sınavlar alınamadı, sadece yerel sınavlar gösterilecek');
        }
      } catch (error) {
        console.error('Error fetching exams:', error);
        setError('Sınavları yüklerken bir hata oluştu.');
      } finally {
        // Gerçekçi bir yükleme deneyimi için kısa bir gecikme ekleyelim
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    };

    fetchExams();
  }, [user]);

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Filter exams based on tab
  const getFilteredExams = () => {
    let filteredExams = [];
    
    switch (tabValue) {
      case 1: // Tamamlananlar
        filteredExams = exams.filter(exam => exam.status === 'completed');
        break;
      case 2: // Bekleyenler
        filteredExams = exams.filter(exam => exam.status === 'pending');
        break;
      default: // Tüm sınavlar
        filteredExams = exams;
        break;
    }
    
    // Sadece kullanıcının kendi sınavlarını veya public sınavları göster
    return filteredExams.filter(exam => 
      // Kullanıcının kendi sınavı ise göster
      (exam.userId === localStorage.getItem('userId')) ||
      // Veya sınav public ise göster
      exam.isPublic === true
    );
  };

  // Render exam card
  const renderExamCard = (exam) => (
    <Grid item xs={12} sm={6} md={4} key={exam.id}>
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
        <CardContent sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h6" component="h2">
              {exam.title}
            </Typography>
            <Chip 
              size="small" 
              color={exam.isPublic ? "success" : "default"}
              label={exam.isPublic ? "Herkese Açık" : "Özel"}
            />
          </Box>
          <Typography color="text.secondary" variant="body2" gutterBottom>
            {exam.description}
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip 
              label={exam.subject} 
              size="small" 
              color="primary" 
              variant="outlined" 
            />
            <Chip 
              label={exam.level} 
              size="small" 
              color="secondary" 
              variant="outlined" 
            />
            <Chip 
              label={`${exam.questionCount} Soru`} 
              size="small" 
              variant="outlined" 
            />
          </Box>
        </CardContent>
        <CardActions>
          <Button 
            size="small" 
            component={RouterLink} 
            to={`/exams/${exam.id}`}
          >
            Görüntüle
          </Button>
          {exam.status === 'pending' && (
            <Button 
              size="small" 
              color="primary" 
              component={RouterLink} 
              to={`/take-exam/${exam.id}`}
            >
              Sınavı Çöz
            </Button>
          )}
        </CardActions>
      </Card>
    </Grid>
  );

  // Show loading state
  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Yükleme animasyonu */}
      {loading ? (
        <LoadingAnimation message="Sınavlarınız yükleniyor..." />
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {/* Header */}
          <Grid item xs={12}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h4" component="h1" gutterBottom>
                Hoşgeldiniz, {user?.displayName || 'Kullanıcı'}
              </Typography>
              <Button
                component={RouterLink}
                to="/create-exam"
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
              >
                Yeni Sınav Oluştur
              </Button>
            </Box>
          </Grid>

          {/* Stats Cards */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <AssignmentIcon color="primary" sx={{ mr: 1 }} />
                  <Typography color="textSecondary">
                    Toplam Sınav
                  </Typography>
                </Box>
                <Typography variant="h3">
                  {stats.totalExams}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <HistoryIcon color="secondary" sx={{ mr: 1 }} />
                  <Typography color="textSecondary">
                    Tamamlanan Sınav
                  </Typography>
                </Box>
                <Typography variant="h3">
                  {stats.completedExams}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <StarIcon color="success" sx={{ mr: 1 }} />
                  <Typography color="textSecondary">
                    Ortalama Puan
                  </Typography>
                </Box>
                <Typography variant="h3">
                  {stats.averageScore.toFixed(1)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12}>
            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  aria-label="exam tabs"
                  centered
                >
                  <Tab label="Tüm Sınavlar" />
                  <Tab label="Tamamlananlar" />
                  <Tab label="Bekleyenler" />
                </Tabs>
              </Box>
              
              {/* Tabs Content */}
              <TabPanel value={tabValue} index={0}>
                {exams.length > 0 ? (
                  <Grid container spacing={3}>
                    {exams.map(exam => renderExamCard(exam))}
                  </Grid>
                ) : (
                  <EmptyState 
                    title="Henüz sınav oluşturmadınız"
                    description="Akıllı Yazılı Hazırlayıcı ile hemen ilk sınavınızı oluşturmaya başlayın. Yapay zeka ile sınav soruları otomatik olarak oluşturulacak."
                    buttonText="İlk Sınavımı Oluştur"
                    buttonLink="/create-exam"
                  />
                )}
              </TabPanel>
              
              {/* Completed Exams Tab */}
              <TabPanel value={tabValue} index={1}>
                {getFilteredExams().length > 0 ? (
                  <Grid container spacing={3}>
                    {getFilteredExams().map(exam => renderExamCard(exam))}
                  </Grid>
                ) : (
                  <EmptyState 
                    title="Henüz tamamlanmış sınavınız yok"
                    description="Sınavları çözdükten sonra burada görüntüleyebilirsiniz."
                    buttonText="Sınav Oluştur"
                    buttonLink="/create-exam"
                  />
                )}
              </TabPanel>
              
              {/* Pending Exams Tab */}
              <TabPanel value={tabValue} index={2}>
                {getFilteredExams().length > 0 ? (
                  <Grid container spacing={3}>
                    {getFilteredExams().map(exam => renderExamCard(exam))}
                  </Grid>
                ) : (
                  <EmptyState 
                    title="Bekleyen sınavınız bulunmuyor"
                    description="Yeni bir sınav oluşturarak hemen çözmeye başlayabilirsiniz."
                    buttonText="Sınav Oluştur"
                    buttonLink="/create-exam"
                  />
                )}
              </TabPanel>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default Dashboard;
