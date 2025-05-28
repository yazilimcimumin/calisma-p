import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import html2pdf from 'html2pdf.js';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Divider,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ShareIcon from '@mui/icons-material/Share';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const ViewExam = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  // Fetch exam data
  useEffect(() => {
    const fetchExam = async () => {
      try {
        setLoading(true);
        // In a real implementation, we would fetch from our API
        // For now, we'll use dummy data
        
        // Simulate API call delay
        setTimeout(() => {
          // Dummy exam data
          const dummyExam = {
            id,
            title: 'Matematik - Türev',
            description: 'Lise seviyesinde türev konusu sınavı',
            level: 'lise',
            subject: 'Matematik',
            createdAt: new Date(2025, 4, 25),
            duration: 40, // minutes
            questions: [
              {
                id: 'q1',
                text: 'Aşağıdakilerden hangisi f(x) = x² fonksiyonunun türevidir?',
                type: 'çoktan_seçmeli',
                options: [
                  'A) f\'(x) = 2x',
                  'B) f\'(x) = x',
                  'C) f\'(x) = 2x²',
                  'D) f\'(x) = x²'
                ],
                correctAnswer: 'A) f\'(x) = 2x',
                explanation: 'f(x) = x^n formundaki bir fonksiyonun türevi f\'(x) = n·x^(n-1) formülü ile bulunur. Dolayısıyla f(x) = x² için f\'(x) = 2x^(2-1) = 2x olur.'
              },
              {
                id: 'q2',
                text: 'Türev alma işlemi bir fonksiyonun anlık değişim hızını verir.',
                type: 'doğru_yanlış',
                options: ['Doğru', 'Yanlış'],
                correctAnswer: 'Doğru',
                explanation: 'Türev, bir fonksiyonun belirli bir noktadaki anlık değişim hızını (eğimini) verir.'
              },
              {
                id: 'q3',
                text: 'f(x) = sin(x) fonksiyonunun türevi nedir?',
                type: 'boşluk_doldurma',
                correctAnswer: 'cos(x)',
                explanation: 'sin(x) fonksiyonunun türevi cos(x)\'tir.'
              }
            ],
            submissions: [
              {
                userId: 'user1',
                userName: 'Ahmet Yılmaz',
                submittedAt: new Date(2025, 4, 26),
                score: 85,
                duration: 35 // minutes
              },
              {
                userId: 'user2',
                userName: 'Ayşe Demir',
                submittedAt: new Date(2025, 4, 26),
                score: 92,
                duration: 28 // minutes
              }
            ]
          };
          
          setExam(dummyExam);
          setLoading(false);
        }, 1000);
        
      } catch (error) {
        console.error('Sınav bilgileri alınırken hata oluştu:', error);
        setError('Sınav bilgileri yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
        setLoading(false);
      }
    };

    fetchExam();
  }, [id]);

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Handle delete exam
  const handleDeleteExam = async () => {
    try {
      setLoading(true);
      // In a real implementation, we would call our API
      // For now, we'll simulate an API call
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Sınav silme hatası:', error);
      setError('Sınav silinirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
      setDeleteDialogOpen(false);
    }
  };
  
  // PDF için referans
  const examContentRef = useRef(null);
  
  // Export to PDF
  const exportToPDF = () => {
    if (!examContentRef.current) {
      alert('PDF oluşturulurken bir hata oluştu!');
      return;
    }
    
    const element = examContentRef.current;
    const options = {
      margin: [10, 10, 10, 10],
      filename: `${exam.title}_sinav.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    // PDF oluşturma işlemi başladığında kullanıcıya bilgi ver
    const loadingToast = alert('PDF oluşturuluyor, lütfen bekleyin...');
    
    html2pdf()
      .set(options)
      .from(element)
      .save()
      .then(() => {
        // İşlem tamamlandığında kullanıcıya bilgi ver
        alert('PDF başarıyla oluşturuldu!');
      })
      .catch(error => {
        console.error('PDF oluşturulurken hata:', error);
        alert('PDF oluşturulurken bir hata oluştu!');
      });
  };
  
  // Share exam
  const shareExam = () => {
    alert('Sınav paylaşma özelliği yakında eklenecek!');
  };
  
  // Assign to students
  const assignToStudents = () => {
    alert('Öğrencilere atama özelliği yakında eklenecek!');
  };
  
  // Show loading state
  if (loading && !exam) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }
  
  // Show error state
  if (error && !exam) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Box sx={{ mt: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<ArrowBackIcon />} 
            component={RouterLink} 
            to="/dashboard"
          >
            Panele Dön
          </Button>
        </Box>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      {exam && (
        <>
          <Box sx={{ mb: 4 }}>
            <Button 
              variant="outlined" 
              startIcon={<ArrowBackIcon />} 
              component={RouterLink} 
              to="/dashboard"
              sx={{ mb: 2 }}
            >
              Panele Dön
            </Button>
            
            <Paper sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="h4" component="h1" gutterBottom>
                    {exam.title}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                    {exam.description}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                    <Chip 
                      label={exam.level === 'ortaokul' ? 'Ortaokul' : exam.level === 'lise' ? 'Lise' : 'Üniversite'} 
                      color="primary" 
                      variant="outlined" 
                    />
                    <Chip 
                      label={exam.subject} 
                      color="secondary" 
                      variant="outlined" 
                    />
                    <Chip 
                      label={`${exam.questions.length} Soru`} 
                      variant="outlined" 
                    />
                    <Chip 
                      label={`${exam.duration} Dakika`} 
                      variant="outlined" 
                    />
                  </Box>
                  <Typography variant="body2" sx={{ mt: 2 }}>
                    Oluşturulma Tarihi: {formatDate(exam.createdAt)}
                  </Typography>
                </Box>
                
                <Box>
                  <Button 
                    variant="outlined" 
                    startIcon={<EditIcon />} 
                    sx={{ mr: 1 }}
                    component={RouterLink}
                    to={`/edit-exam/${exam.id}`}
                  >
                    Düzenle
                  </Button>
                  <Button 
                    variant="outlined" 
                    color="error" 
                    startIcon={<DeleteIcon />} 
                    onClick={() => setDeleteDialogOpen(true)}
                  >
                    Sil
                  </Button>
                </Box>
              </Box>
              
              <Box sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button 
                  variant="contained" 
                  component={RouterLink} 
                  to={`/take-exam/${exam.id}`}
                >
                  Sınavı Çöz
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<PictureAsPdfIcon />} 
                  onClick={exportToPDF}
                >
                  PDF İndir
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<ShareIcon />} 
                  onClick={shareExam}
                >
                  Paylaş
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<PersonAddIcon />} 
                  onClick={assignToStudents}
                >
                  Öğrencilere Ata
                </Button>
              </Box>
            </Paper>
          </Box>
          
          {/* Questions Section - PDF için referans ekliyoruz */}
          <Paper sx={{ p: 3, mb: 4 }} ref={examContentRef}>
            <Typography variant="h5" component="h2" gutterBottom>
              {exam.title} - Sorular
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              <Chip label={`Konu: ${exam.subject}`} color="primary" variant="outlined" />
              <Chip label={`Seviye: ${exam.level}`} color="secondary" variant="outlined" />
              <Chip label={`Süre: ${exam.duration} dk`} variant="outlined" />
            </Box>
            <Divider sx={{ mb: 3 }} />
            
            {exam.questions.map((question, index) => (
              <Card key={question.id} sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Soru {index + 1}
                  </Typography>
                  
                  <Typography variant="body1" gutterBottom>
                    {question.text}
                  </Typography>
                  
                  {question.type === 'çoktan_seçmeli' && (
                    <Box sx={{ mt: 2 }}>
                      {question.options.map((option, i) => (
                        <Typography 
                          key={i} 
                          variant="body2" 
                          sx={{ 
                            mb: 1, 
                            fontWeight: option === question.correctAnswer ? 'bold' : 'normal',
                            color: option === question.correctAnswer ? 'success.main' : 'inherit'
                          }}
                        >
                          {option}
                        </Typography>
                      ))}
                    </Box>
                  )}
                  
                  {question.type === 'doğru_yanlış' && (
                    <Box sx={{ mt: 2 }}>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          fontWeight: 'bold',
                          color: 'success.main'
                        }}
                      >
                        Doğru Cevap: {question.correctAnswer}
                      </Typography>
                    </Box>
                  )}
                  
                  {(question.type === 'boşluk_doldurma' || question.type === 'açık_uçlu') && (
                    <Box sx={{ mt: 2 }}>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          fontWeight: 'bold',
                          color: 'success.main'
                        }}
                      >
                        Doğru Cevap: {question.correctAnswer}
                      </Typography>
                    </Box>
                  )}
                  
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2">Açıklama:</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {question.explanation}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mt: 2 }}>
                    <Chip 
                      label={
                        question.type === 'çoktan_seçmeli' ? 'Çoktan Seçmeli' :
                        question.type === 'doğru_yanlış' ? 'Doğru/Yanlış' :
                        question.type === 'boşluk_doldurma' ? 'Boşluk Doldurma' : 'Açık Uçlu'
                      } 
                      size="small" 
                      color="primary" 
                      variant="outlined" 
                    />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Paper>
          
          {/* Submissions Section */}
          {exam.submissions && exam.submissions.length > 0 && (
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" component="h2" gutterBottom>
                Çözümler
              </Typography>
              <Divider sx={{ mb: 3 }} />
              
              <Grid container spacing={3}>
                {exam.submissions.map((submission) => (
                  <Grid item key={submission.userId} xs={12} sm={6} md={4}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {submission.userName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Tarih: {formatDate(submission.submittedAt)}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          Süre: {submission.duration} dakika
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                          <Typography variant="body1" sx={{ mr: 1 }}>
                            Puan:
                          </Typography>
                          <Chip 
                            label={`${submission.score}/100`} 
                            color={submission.score >= 70 ? "success" : submission.score >= 50 ? "warning" : "error"} 
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          )}
          
          {/* Delete Confirmation Dialog */}
          <Dialog
            open={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
          >
            <DialogTitle>Sınavı Sil</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Bu sınavı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDeleteDialogOpen(false)}>İptal</Button>
              <Button onClick={handleDeleteExam} color="error" autoFocus>
                Sil
              </Button>
            </DialogActions>
          </Dialog>
        </>
      )}
    </Container>
  );
};

export default ViewExam;
