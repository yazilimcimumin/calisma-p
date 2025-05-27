import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  TextField,
  Stepper,
  Step,
  StepButton,
  CircularProgress,
  Alert,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  LinearProgress
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckIcon from '@mui/icons-material/Check';
import TimerIcon from '@mui/icons-material/Timer';

const TakeExam = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [results, setResults] = useState(null);
  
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
                correctAnswer: 'A) f\'(x) = 2x'
              },
              {
                id: 'q2',
                text: 'Türev alma işlemi bir fonksiyonun anlık değişim hızını verir.',
                type: 'doğru_yanlış',
                options: ['Doğru', 'Yanlış'],
                correctAnswer: 'Doğru'
              },
              {
                id: 'q3',
                text: 'f(x) = sin(x) fonksiyonunun türevi nedir?',
                type: 'boşluk_doldurma',
                correctAnswer: 'cos(x)'
              },
              {
                id: 'q4',
                text: 'Aşağıdakilerden hangisi zincir kuralının uygulandığı bir örnektir?',
                type: 'çoktan_seçmeli',
                options: [
                  'A) d/dx(x²) = 2x',
                  'B) d/dx(sin(x²)) = 2x·cos(x²)',
                  'C) d/dx(x + sin(x)) = 1 + cos(x)',
                  'D) d/dx(x·sin(x)) = sin(x) + x·cos(x)'
                ],
                correctAnswer: 'B) d/dx(sin(x²)) = 2x·cos(x²)'
              },
              {
                id: 'q5',
                text: 'Bir fonksiyonun türevi sıfır ise, bu fonksiyon sabittir.',
                type: 'doğru_yanlış',
                options: ['Doğru', 'Yanlış'],
                correctAnswer: 'Doğru'
              }
            ]
          };
          
          // Initialize answers object
          const initialAnswers = {};
          dummyExam.questions.forEach(question => {
            initialAnswers[question.id] = '';
          });
          
          setExam(dummyExam);
          setAnswers(initialAnswers);
          setTimeLeft(dummyExam.duration * 60); // Convert minutes to seconds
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
  
  // Timer countdown
  useEffect(() => {
    let timer;
    if (examStarted && !examFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            clearInterval(timer);
            handleSubmitExam();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [examStarted, examFinished, timeLeft]);
  
  // Format time
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };
  
  // Handle answer change
  const handleAnswerChange = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value
    });
  };
  
  // Handle step change
  const handleStepChange = (step) => {
    setActiveStep(step);
  };
  
  // Handle next question
  const handleNext = () => {
    if (activeStep < exam.questions.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };
  
  // Handle previous question
  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };
  
  // Start exam
  const handleStartExam = () => {
    setExamStarted(true);
  };
  
  // Submit exam
  const handleSubmitExam = async () => {
    setConfirmSubmitOpen(false);
    setLoading(true);
    
    try {
      // In a real implementation, we would call our API
      // For now, we'll simulate an API call
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Calculate results
      let correctCount = 0;
      const questionResults = {};
      
      exam.questions.forEach(question => {
        const isCorrect = answers[question.id] === question.correctAnswer;
        if (isCorrect) correctCount++;
        
        questionResults[question.id] = {
          userAnswer: answers[question.id],
          correctAnswer: question.correctAnswer,
          isCorrect
        };
      });
      
      const score = Math.round((correctCount / exam.questions.length) * 100);
      
      setResults({
        score,
        correctCount,
        totalQuestions: exam.questions.length,
        questionResults,
        timeSpent: exam.duration * 60 - timeLeft
      });
      
      setExamFinished(true);
      setLoading(false);
    } catch (error) {
      console.error('Sınav gönderme hatası:', error);
      setError('Sınav gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
      setLoading(false);
    }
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
  
  // Render exam start screen
  if (exam && !examStarted) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            {exam.title}
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" gutterBottom>
            {exam.description}
          </Typography>
          
          <Divider sx={{ my: 3 }} />
          
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Sınav Bilgileri
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Konu:</strong> {exam.subject}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Seviye:</strong> {exam.level === 'ortaokul' ? 'Ortaokul' : exam.level === 'lise' ? 'Lise' : 'Üniversite'}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Soru Sayısı:</strong> {exam.questions.length}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Süre:</strong> {exam.duration} dakika
            </Typography>
          </Box>
          
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Sınav Kuralları
            </Typography>
            <Typography variant="body2" paragraph>
              1. Sınav başladıktan sonra süre işlemeye başlayacaktır.
            </Typography>
            <Typography variant="body2" paragraph>
              2. Soruları istediğiniz sırada cevaplayabilirsiniz.
            </Typography>
            <Typography variant="body2" paragraph>
              3. Süre dolduğunda sınav otomatik olarak tamamlanacaktır.
            </Typography>
            <Typography variant="body2" paragraph>
              4. Sınavı tamamlamak için tüm soruları cevaplamanız gerekmez.
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button 
              variant="outlined" 
              startIcon={<ArrowBackIcon />} 
              component={RouterLink} 
              to="/dashboard"
            >
              Vazgeç
            </Button>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleStartExam}
            >
              Sınava Başla
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }
  
  // Render exam results
  if (examFinished && results) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            Sınav Sonuçları
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            my: 4 
          }}>
            <Box sx={{ 
              width: 150, 
              height: 150, 
              borderRadius: '50%', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              bgcolor: results.score >= 70 ? 'success.main' : results.score >= 50 ? 'warning.main' : 'error.main',
              color: 'white',
              mb: 2
            }}>
              <Typography variant="h3">
                {results.score}%
              </Typography>
            </Box>
            
            <Typography variant="h6" gutterBottom>
              {results.correctCount} / {results.totalQuestions} Doğru
            </Typography>
            
            <Typography variant="body1" color="text.secondary">
              Süre: {Math.floor(results.timeSpent / 60)} dakika {results.timeSpent % 60} saniye
            </Typography>
          </Box>
          
          <Divider sx={{ my: 3 }} />
          
          <Typography variant="h6" gutterBottom>
            Soru Detayları
          </Typography>
          
          {exam.questions.map((question, index) => {
            const result = results.questionResults[question.id];
            return (
              <Box key={question.id} sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Soru {index + 1}: {question.text}
                </Typography>
                
                <Box sx={{ ml: 2 }}>
                  {question.type === 'çoktan_seçmeli' && (
                    <Box>
                      {question.options.map((option, i) => (
                        <Typography 
                          key={i} 
                          variant="body2" 
                          sx={{ 
                            mb: 1, 
                            color: option === question.correctAnswer 
                              ? 'success.main' 
                              : (option === result.userAnswer && !result.isCorrect) 
                                ? 'error.main' 
                                : 'inherit',
                            fontWeight: (option === question.correctAnswer || option === result.userAnswer) ? 'bold' : 'normal'
                          }}
                        >
                          {option} {option === question.correctAnswer && '✓'}
                        </Typography>
                      ))}
                    </Box>
                  )}
                  
                  {question.type === 'doğru_yanlış' && (
                    <Box>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          mb: 1,
                          color: result.isCorrect ? 'success.main' : 'error.main',
                          fontWeight: 'bold'
                        }}
                      >
                        Cevabınız: {result.userAnswer || 'Boş'}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: 'success.main',
                          fontWeight: 'bold'
                        }}
                      >
                        Doğru Cevap: {question.correctAnswer}
                      </Typography>
                    </Box>
                  )}
                  
                  {question.type === 'boşluk_doldurma' && (
                    <Box>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          mb: 1,
                          color: result.isCorrect ? 'success.main' : 'error.main',
                          fontWeight: 'bold'
                        }}
                      >
                        Cevabınız: {result.userAnswer || 'Boş'}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: 'success.main',
                          fontWeight: 'bold'
                        }}
                      >
                        Doğru Cevap: {question.correctAnswer}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            );
          })}
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button 
              variant="outlined" 
              startIcon={<ArrowBackIcon />} 
              component={RouterLink} 
              to="/dashboard"
            >
              Panele Dön
            </Button>
            <Button 
              variant="contained" 
              component={RouterLink} 
              to={`/exams/${id}`}
            >
              Sınavı Görüntüle
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      {exam && (
        <Paper sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" component="h1">
              {exam.title}
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              bgcolor: timeLeft < 300 ? 'error.main' : timeLeft < 600 ? 'warning.main' : 'primary.main',
              color: 'white',
              py: 1,
              px: 2,
              borderRadius: 1
            }}>
              <TimerIcon sx={{ mr: 1 }} />
              <Typography variant="body1">
                {formatTime(timeLeft)}
              </Typography>
            </Box>
          </Box>
          
          <LinearProgress 
            variant="determinate" 
            value={(1 - timeLeft / (exam.duration * 60)) * 100} 
            sx={{ mb: 3 }}
            color={timeLeft < 300 ? 'error' : timeLeft < 600 ? 'warning' : 'primary'}
          />
          
          <Stepper 
            nonLinear 
            activeStep={activeStep} 
            sx={{ mb: 4 }}
          >
            {exam.questions.map((question, index) => (
              <Step key={index} completed={answers[question.id] !== ''}>
                <StepButton onClick={() => handleStepChange(index)}>
                  {index + 1}
                </StepButton>
              </Step>
            ))}
          </Stepper>
          
          {exam.questions[activeStep] && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Soru {activeStep + 1}: {exam.questions[activeStep].text}
              </Typography>
              
              <Box sx={{ my: 3 }}>
                {exam.questions[activeStep].type === 'çoktan_seçmeli' && (
                  <FormControl component="fieldset">
                    <RadioGroup
                      value={answers[exam.questions[activeStep].id]}
                      onChange={(e) => handleAnswerChange(exam.questions[activeStep].id, e.target.value)}
                    >
                      {exam.questions[activeStep].options.map((option, i) => (
                        <FormControlLabel key={i} value={option} control={<Radio />} label={option} />
                      ))}
                    </RadioGroup>
                  </FormControl>
                )}
                
                {exam.questions[activeStep].type === 'doğru_yanlış' && (
                  <FormControl component="fieldset">
                    <RadioGroup
                      value={answers[exam.questions[activeStep].id]}
                      onChange={(e) => handleAnswerChange(exam.questions[activeStep].id, e.target.value)}
                    >
                      <FormControlLabel value="Doğru" control={<Radio />} label="Doğru" />
                      <FormControlLabel value="Yanlış" control={<Radio />} label="Yanlış" />
                    </RadioGroup>
                  </FormControl>
                )}
                
                {exam.questions[activeStep].type === 'boşluk_doldurma' && (
                  <TextField
                    fullWidth
                    label="Cevabınız"
                    value={answers[exam.questions[activeStep].id]}
                    onChange={(e) => handleAnswerChange(exam.questions[activeStep].id, e.target.value)}
                    variant="outlined"
                  />
                )}
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  variant="outlined"
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  disabled={activeStep === 0}
                >
                  Önceki Soru
                </Button>
                
                {activeStep === exam.questions.length - 1 ? (
                  <Button
                    variant="contained"
                    color="success"
                    endIcon={<CheckIcon />}
                    onClick={() => setConfirmSubmitOpen(true)}
                  >
                    Sınavı Bitir
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    onClick={handleNext}
                  >
                    Sonraki Soru
                  </Button>
                )}
              </Box>
            </Box>
          )}
          
          {/* Submit Confirmation Dialog */}
          <Dialog
            open={confirmSubmitOpen}
            onClose={() => setConfirmSubmitOpen(false)}
          >
            <DialogTitle>Sınavı Tamamla</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Sınavı tamamlamak istediğinizden emin misiniz? Bu işlem geri alınamaz.
                {Object.values(answers).some(a => a === '') && (
                  <Box component="span" sx={{ display: 'block', mt: 2, color: 'warning.main' }}>
                    Dikkat: Cevaplanmamış sorular var!
                  </Box>
                )}
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setConfirmSubmitOpen(false)}>İptal</Button>
              <Button onClick={handleSubmitExam} color="primary" autoFocus>
                Tamamla
              </Button>
            </DialogActions>
          </Dialog>
        </Paper>
      )}
    </Container>
  );
};

export default TakeExam;
