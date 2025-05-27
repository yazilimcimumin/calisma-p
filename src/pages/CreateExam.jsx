import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
  Alert,
  CircularProgress,
  Divider,
  Card,
  CardContent,
  IconButton,
  Chip
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

const steps = ['Sınav Bilgileri', 'Soru Üretimi', 'Önizleme ve Kaydetme'];

const CreateExam = ({ user }) => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form state
  const [examData, setExamData] = useState({
    title: '',
    description: '',
    level: 'lise',
    subject: '',
    questionCount: 10,
    duration: 40, // minutes
    questionTypes: ['çoktan_seçmeli', 'doğru_yanlış']
  });
  
  // Generated questions
  const [questions, setQuestions] = useState([]);
  
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setExamData({
      ...examData,
      [name]: value
    });
  };
  
  // Handle checkbox changes for question types
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    
    if (checked) {
      setExamData({
        ...examData,
        questionTypes: [...examData.questionTypes, name]
      });
    } else {
      setExamData({
        ...examData,
        questionTypes: examData.questionTypes.filter(type => type !== name)
      });
    }
  };
  
  // Handle next step
  const handleNext = () => {
    if (activeStep === 0) {
      // Validate first step
      if (!examData.title || !examData.subject || !examData.level) {
        setError('Lütfen tüm gerekli alanları doldurun.');
        return;
      }
      setError('');
    }
    
    if (activeStep === 1) {
      // Generate questions with AI
      generateQuestions();
      return;
    }
    
    setActiveStep((prevStep) => prevStep + 1);
  };
  
  // Handle back step
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    setError('');
    setSuccess('');
  };
  
  // Generate questions with AI
  const generateQuestions = async () => {
    setLoading(true);
    setError('');
    
    try {
      // In a real implementation, we would call our API
      // For now, we'll simulate an API call with dummy data
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Dummy questions based on exam data
      const dummyQuestions = [];
      
      for (let i = 1; i <= examData.questionCount; i++) {
        if (examData.questionTypes.includes('çoktan_seçmeli')) {
          dummyQuestions.push({
            id: `q${i}`,
            text: `${examData.subject} ile ilgili çoktan seçmeli soru ${i}?`,
            type: 'çoktan_seçmeli',
            options: [
              'A) Birinci seçenek',
              'B) İkinci seçenek',
              'C) Üçüncü seçenek',
              'D) Dördüncü seçenek'
            ],
            correctAnswer: 'A) Birinci seçenek',
            explanation: 'Bu sorunun açıklaması burada yer alacak.'
          });
        } else if (examData.questionTypes.includes('doğru_yanlış')) {
          dummyQuestions.push({
            id: `q${i}`,
            text: `${examData.subject} ile ilgili doğru/yanlış soru ${i}?`,
            type: 'doğru_yanlış',
            options: ['Doğru', 'Yanlış'],
            correctAnswer: 'Doğru',
            explanation: 'Bu sorunun açıklaması burada yer alacak.'
          });
        } else if (examData.questionTypes.includes('boşluk_doldurma')) {
          dummyQuestions.push({
            id: `q${i}`,
            text: `${examData.subject} ile ilgili boşluk doldurma soru ${i}: __________ boşluğu doldurun.`,
            type: 'boşluk_doldurma',
            correctAnswer: 'Doğru cevap',
            explanation: 'Bu sorunun açıklaması burada yer alacak.'
          });
        } else {
          dummyQuestions.push({
            id: `q${i}`,
            text: `${examData.subject} ile ilgili açık uçlu soru ${i}?`,
            type: 'açık_uçlu',
            correctAnswer: 'Örnek cevap burada yer alacak.',
            explanation: 'Bu sorunun açıklaması burada yer alacak.'
          });
        }
      }
      
      setQuestions(dummyQuestions);
      setSuccess('Sorular başarıyla oluşturuldu!');
      setActiveStep((prevStep) => prevStep + 1);
    } catch (error) {
      console.error('Soru üretme hatası:', error);
      setError('Sorular oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Save exam
  const saveExam = async () => {
    setLoading(true);
    setError('');
    
    try {
      // In a real implementation, we would call our API
      // For now, we'll simulate an API call
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess('Sınav başarıyla kaydedildi!');
      
      // Navigate to dashboard after a short delay
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Sınav kaydetme hatası:', error);
      setError('Sınav kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Export to PDF
  const exportToPDF = () => {
    alert('PDF dışa aktarma özelliği yakında eklenecek!');
  };
  
  // Edit question
  const handleEditQuestion = (id) => {
    // In a real implementation, we would open a modal to edit the question
    alert(`Soru düzenleme özelliği yakında eklenecek! Soru ID: ${id}`);
  };
  
  // Delete question
  const handleDeleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };
  
  // Render step content
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Sınav Bilgileri
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  required
                  id="title"
                  name="title"
                  label="Sınav Başlığı"
                  fullWidth
                  value={examData.title}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  id="description"
                  name="description"
                  label="Açıklama"
                  fullWidth
                  multiline
                  rows={2}
                  value={examData.description}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel id="level-label">Seviye</InputLabel>
                  <Select
                    labelId="level-label"
                    id="level"
                    name="level"
                    value={examData.level}
                    label="Seviye"
                    onChange={handleChange}
                  >
                    <MenuItem value="ortaokul">Ortaokul</MenuItem>
                    <MenuItem value="lise">Lise</MenuItem>
                    <MenuItem value="üniversite">Üniversite</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  id="subject"
                  name="subject"
                  label="Konu"
                  fullWidth
                  value={examData.subject}
                  onChange={handleChange}
                  placeholder="Örn: Matematik - Türev"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  id="questionCount"
                  name="questionCount"
                  label="Soru Sayısı"
                  type="number"
                  fullWidth
                  value={examData.questionCount}
                  onChange={handleChange}
                  InputProps={{ inputProps: { min: 1, max: 50 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  id="duration"
                  name="duration"
                  label="Süre (Dakika)"
                  type="number"
                  fullWidth
                  value={examData.duration}
                  onChange={handleChange}
                  InputProps={{ inputProps: { min: 5, max: 180 } }}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Soru Tipleri
                </Typography>
                <FormGroup row>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={examData.questionTypes.includes('çoktan_seçmeli')}
                        onChange={handleCheckboxChange}
                        name="çoktan_seçmeli"
                      />
                    }
                    label="Çoktan Seçmeli"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={examData.questionTypes.includes('doğru_yanlış')}
                        onChange={handleCheckboxChange}
                        name="doğru_yanlış"
                      />
                    }
                    label="Doğru/Yanlış"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={examData.questionTypes.includes('boşluk_doldurma')}
                        onChange={handleCheckboxChange}
                        name="boşluk_doldurma"
                      />
                    }
                    label="Boşluk Doldurma"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={examData.questionTypes.includes('açık_uçlu')}
                        onChange={handleCheckboxChange}
                        name="açık_uçlu"
                      />
                    }
                    label="Açık Uçlu"
                  />
                </FormGroup>
              </Grid>
            </Grid>
          </Box>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Soru Üretimi
            </Typography>
            <Alert severity="info" sx={{ mb: 3 }}>
              Aşağıdaki bilgilerle sorular oluşturulacak. "Soruları Oluştur" butonuna tıklayarak devam edin.
            </Alert>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1">Sınav Başlığı:</Typography>
                <Typography variant="body1" gutterBottom>{examData.title}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1">Konu:</Typography>
                <Typography variant="body1" gutterBottom>{examData.subject}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1">Seviye:</Typography>
                <Typography variant="body1" gutterBottom>
                  {examData.level === 'ortaokul' ? 'Ortaokul' : 
                   examData.level === 'lise' ? 'Lise' : 'Üniversite'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1">Soru Sayısı:</Typography>
                <Typography variant="body1" gutterBottom>{examData.questionCount}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle1">Soru Tipleri:</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                  {examData.questionTypes.map((type) => (
                    <Chip 
                      key={type} 
                      label={
                        type === 'çoktan_seçmeli' ? 'Çoktan Seçmeli' :
                        type === 'doğru_yanlış' ? 'Doğru/Yanlış' :
                        type === 'boşluk_doldurma' ? 'Boşluk Doldurma' : 'Açık Uçlu'
                      } 
                      color="primary" 
                      variant="outlined" 
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Önizleme ve Kaydetme
            </Typography>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1">
                {examData.title} - {examData.subject} ({examData.level})
              </Typography>
              <Box>
                <Button 
                  variant="outlined" 
                  startIcon={<PictureAsPdfIcon />} 
                  onClick={exportToPDF}
                  sx={{ mr: 1 }}
                >
                  PDF İndir
                </Button>
                <Button 
                  variant="contained" 
                  startIcon={<SaveIcon />} 
                  onClick={saveExam}
                  disabled={loading}
                >
                  {loading ? 'Kaydediliyor...' : 'Sınavı Kaydet'}
                </Button>
              </Box>
            </Box>
            
            <Divider sx={{ mb: 3 }} />
            
            {questions.length === 0 ? (
              <Alert severity="warning">
                Henüz soru oluşturulmadı. Lütfen geri dönüp soruları oluşturun.
              </Alert>
            ) : (
              <Box>
                {questions.map((question, index) => (
                  <Card key={question.id} sx={{ mb: 3 }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Typography variant="h6" gutterBottom>
                          Soru {index + 1}
                        </Typography>
                        <Box>
                          <IconButton 
                            size="small" 
                            onClick={() => handleEditQuestion(question.id)}
                            sx={{ mr: 1 }}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            color="error" 
                            onClick={() => handleDeleteQuestion(question.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </Box>
                      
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
              </Box>
            )}
          </Box>
        );
      default:
        return 'Bilinmeyen adım';
    }
  };
  
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Sınav Oluştur
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        
        {success && (
          <Alert severity="success" sx={{ mb: 3 }}>
            {success}
          </Alert>
        )}
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {getStepContent(activeStep)}
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={handleBack}
                disabled={activeStep === 0}
              >
                Geri
              </Button>
              
              <Button
                variant="contained"
                endIcon={activeStep === steps.length - 1 ? <SaveIcon /> : <ArrowForwardIcon />}
                onClick={activeStep === steps.length - 1 ? saveExam : handleNext}
              >
                {activeStep === 0 ? 'Devam Et' : 
                 activeStep === 1 ? 'Soruları Oluştur' : 
                 'Sınavı Kaydet'}
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
};

export default CreateExam;
