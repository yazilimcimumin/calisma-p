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

  // Fetch user's exams
  useEffect(() => {
    const fetchExams = async () => {
      try {
        setLoading(true);
        // In a real implementation, we would fetch from our API
        // For now, we'll use dummy data
        const dummyExams = [
          {
            id: '1',
            title: 'Matematik - Türev',
            description: 'Lise seviyesinde türev konusu sınavı',
            level: 'lise',
            subject: 'Matematik',
            createdAt: new Date(2025, 4, 25),
            questionCount: 10,
            status: 'completed',
            score: 85
          },
          {
            id: '2',
            title: 'Fizik - Elektrik',
            description: 'Lise seviyesinde elektrik konusu sınavı',
            level: 'lise',
            subject: 'Fizik',
            createdAt: new Date(2025, 4, 26),
            questionCount: 15,
            status: 'pending'
          },
          {
            id: '3',
            title: 'Türkçe - Paragraf',
            description: 'Ortaokul seviyesinde paragraf soruları',
            level: 'ortaokul',
            subject: 'Türkçe',
            createdAt: new Date(2025, 4, 27),
            questionCount: 20,
            status: 'completed',
            score: 92
          }
        ];
        
        // Simulate API call delay
        setTimeout(() => {
          setExams(dummyExams);
          
          // Calculate stats
          const completed = dummyExams.filter(exam => exam.status === 'completed');
          const totalScore = completed.reduce((sum, exam) => sum + exam.score, 0);
          const avgScore = completed.length > 0 ? totalScore / completed.length : 0;
          
          setStats({
            totalExams: dummyExams.length,
            completedExams: completed.length,
            averageScore: avgScore
          });
          
          setLoading(false);
        }, 1000);
        
      } catch (error) {
        console.error('Sınavlar alınırken hata oluştu:', error);
        setError('Sınavlar yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
        setLoading(false);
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

  // Render exam cards
  const renderExamCards = (exams) => {
    if (exams.length === 0) {
      return (
        <Alert severity="info" sx={{ mt: 2 }}>
          Henüz sınav bulunmuyor. Yeni bir sınav oluşturmak için "Yeni Sınav Oluştur" butonuna tıklayın.
        </Alert>
      );
    }

    return (
      <Grid container spacing={3}>
        {exams.map((exam) => (
          <Grid item key={exam.id} xs={12} sm={6} md={4}>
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
                <Typography variant="h5" component="h2" gutterBottom>
                  {exam.title}
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  {exam.description}
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip 
                    label={exam.level.charAt(0).toUpperCase() + exam.level.slice(1)} 
                    size="small" 
                    color="primary" 
                    variant="outlined" 
                  />
                  <Chip 
                    label={exam.subject} 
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
                <Typography variant="body2" sx={{ mt: 2 }}>
                  Oluşturulma: {formatDate(exam.createdAt)}
                </Typography>
                {exam.status === 'completed' && (
                  <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                    <Typography variant="body1" sx={{ mr: 1 }}>
                      Puan:
                    </Typography>
                    <Chip 
                      label={`${exam.score}/100`} 
                      color={exam.score >= 70 ? "success" : exam.score >= 50 ? "warning" : "error"} 
                    />
                  </Box>
                )}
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
        ))}
      </Grid>
    );
  };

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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Hoş Geldiniz, {user?.displayName || 'Kullanıcı'}
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/create-exam"
        >
          Yeni Sınav Oluştur
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Paper 
            sx={{ 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              bgcolor: 'primary.light',
              color: 'white'
            }}
          >
            <SchoolIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h5" component="div">
              {stats.totalExams}
            </Typography>
            <Typography variant="body1">
              Toplam Sınav
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper 
            sx={{ 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              bgcolor: 'secondary.light',
              color: 'white'
            }}
          >
            <HistoryIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h5" component="div">
              {stats.completedExams}
            </Typography>
            <Typography variant="body1">
              Tamamlanan Sınav
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper 
            sx={{ 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              bgcolor: 'success.light',
              color: 'white'
            }}
          >
            <StarIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h5" component="div">
              {stats.averageScore.toFixed(1)}%
            </Typography>
            <Typography variant="body1">
              Ortalama Puan
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="exam tabs">
            <Tab label="Tüm Sınavlar" />
            <Tab label="Bekleyen Sınavlar" />
            <Tab label="Tamamlanan Sınavlar" />
          </Tabs>
        </Box>
        <TabPanel value={tabValue} index={0}>
          {renderExamCards(exams)}
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          {renderExamCards(exams.filter(exam => exam.status === 'pending'))}
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          {renderExamCards(exams.filter(exam => exam.status === 'completed'))}
        </TabPanel>
      </Box>
    </Container>
  );
};

export default Dashboard;
