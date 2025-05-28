import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import turkceVeriTabani from '../data/turkce-sorular';

// API URL'sini .env dosyasından al
const API_URL = import.meta.env.VITE_API_URL;

// Axios instance oluştur
const api = axios.create({
  baseURL: API_URL
});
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
    questionTypes: ['çoktan_seçmeli', 'doğru_yanlış'],
    isPublic: false // Varsayılan olarak private
  });
  
  // Konu seçenekleri (seviyeye göre değişir)
  const subjectOptions = {
    ortaokul: [
      'Matematik - Sayılar',
      'Matematik - Kesirler',
      'Matematik - Geometri',
      'Fen Bilimleri - Madde ve Özellikleri',
      'Fen Bilimleri - Canlılar',
      'Türkçe - Dilbilgisi',
      'Türkçe - Anlam Bilgisi',
      'Sosyal Bilgiler - Tarih',
      'Sosyal Bilgiler - Coğrafya',
      'İngilizce - Temel Kelimeler',
      'İngilizce - Gramer'
    ],
    lise: [
      'Matematik - Fonksiyonlar',
      'Matematik - Türev',
      'Matematik - İntegral',
      'Fizik - Mekanik',
      'Fizik - Elektrik',
      'Kimya - Atomun Yapısı',
      'Kimya - Organik Kimya',
      'Biyoloji - Hücre',
      'Biyoloji - Genetik',
      'Edebiyat - Şiir',
      'Edebiyat - Roman',
      'Tarih - Osmanlı',
      'Tarih - Cumhuriyet',
      'Coğrafya - Türkiye',
      'Coğrafya - Dünya'
    ],
    üniversite: [
      'Matematik - Lineer Cebir',
      'Matematik - Diferansiyel Denklemler',
      'Fizik - Kuantum Mekaniği',
      'Fizik - Termodinamik',
      'Kimya - Analitik Kimya',
      'Kimya - Fizikokimya',
      'Biyoloji - Moleküler Biyoloji',
      'Biyoloji - Ekoloji',
      'Bilgisayar - Veri Yapıları',
      'Bilgisayar - Algoritmalar',
      'Elektrik-Elektronik - Devreler',
      'Elektrik-Elektronik - Sinyaller',
      'İşletme - Muhasebe',
      'İşletme - Finans',
      'Hukuk - Anayasa',
      'Hukuk - Medeni Hukuk'
    ]
  };
  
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
  
  // Generate questions directly from Open Trivia 
  const generateQuestions = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      console.log('Soru üretimi başlatılıyor...');
      console.log('Gönderilen veri:', {
        level: examData.level,
        subject: examData.subject,
        questionCount: examData.questionCount,
        questionTypes: examData.questionTypes
      });
      
      // Önce yerel Türkçe veritabanımızı kontrol edelim
      let formattedQuestions = [];
      let useLocalDatabase = false;
      
      // Fizik ve Elektrik konuları için yerel veritabanımızı kullanalım
      if (examData.subject === 'Fizik' || examData.subject.includes('Elektrik') || examData.subject.includes('Fizik')) {
        console.log('Yerel Türkçe veritabanı kullanılıyor...');
        useLocalDatabase = true;
        
        // Konu ve seviyeye göre uygun soru setini seç
        let questionSet = [];
        
        if (examData.subject === 'Fizik' || examData.subject.includes('Fizik')) {
          // Fizik konuları
          if (examData.subject.includes('Elektrik')) {
            questionSet = turkceVeriTabani['10_sinif_fizik_elektrik'];
          } else if (examData.subject.includes('Manyetizma')) {
            questionSet = turkceVeriTabani['10_sinif_fizik_manyetizma'];
          } else {
            // Genel fizik konuları - tüm fizik sorularını birleştir
            questionSet = [
              ...turkceVeriTabani['10_sinif_fizik_elektrik'],
              ...turkceVeriTabani['10_sinif_fizik_manyetizma']
            ];
          }
        }
        
        // Soru sayısı kadar rastgele soru seç
        if (questionSet.length > 0) {
          // Soruları karıştır
          const shuffledQuestions = [...questionSet].sort(() => Math.random() - 0.5);
          
          // İstenen sayıda soruyu al
          formattedQuestions = shuffledQuestions
            .slice(0, examData.questionCount)
            .map((question, index) => ({
              ...question,
              id: `q_${index + 1}`
            }));
        }
      }
      
      // Eğer yerel veritabanı kullanılmadıysa veya yeterli soru bulunamadıysa, API'yi kullan
      if (!useLocalDatabase || formattedQuestions.length < examData.questionCount) {
        console.log('Open Trivia Database API kullanılıyor...');
        
        // Kategori eşleştirmeleri - Open Trivia Database kategorileri
        const categoryMapping = {
          'Matematik': 19, // Science: Mathematics
          'Tarih': 23, // History
          'Coğrafya': 22, // Geography
          'Bilim': 17, // Science & Nature
          'Spor': 21, // Sports
          'Sanat': 25, // Art
          'Genel Kültür': 9, // General Knowledge
          'Bilgisayar': 18, // Science: Computers
          'Edebiyat': 10, // Entertainment: Books
          'Film': 11, // Entertainment: Film
          'Müzik': 12, // Entertainment: Music
          'Televizyon': 14, // Entertainment: Television
          'Video Oyunları': 15, // Entertainment: Video Games
          'Mitoloji': 20, // Mythology
          'Politika': 24, // Politics
          'Hayvanlar': 27, // Animals
          'Araçlar': 28, // Vehicles
          'Animeler': 31, // Entertainment: Japanese Anime & Manga
          'Karikatürler': 32, // Entertainment: Cartoon & Animations
        };
        
        // Zorluk seviyesi eşleştirmeleri
        const difficultyMapping = {
          'ortaokul': 'easy',
          'lise': 'medium',
          'üniversite': 'hard'
        };
        
        // Kategori ve zorluk seviyesini belirle
        const category = categoryMapping[examData.subject] || 9; // Varsayılan: Genel Kültür
        const difficulty = difficultyMapping[examData.level] || 'medium'; // Varsayılan: Orta
        
        // Kaç soru almamız gerektiğini hesapla
        const remainingQuestionCount = examData.questionCount - formattedQuestions.length;
        
        // Open Trivia Database API'den soruları al
        const apiUrl = `https://opentdb.com/api.php?amount=${remainingQuestionCount}&category=${category}&difficulty=${difficulty}&type=multiple`;
        
        console.log('API URL:', apiUrl);
        
        const response = await axios.get(apiUrl);
        
        if (response.data.response_code !== 0) {
          throw new Error(`API hatası: ${response.data.response_code}`);
        }
        
        // API'den gelen soruları formatlayarak işle
        const apiQuestions = response.data.results.map((question, index) => {
          // Tüm cevapları karıştır
          const options = [
            { id: 'A', text: question.correct_answer },
            { id: 'B', text: question.incorrect_answers[0] },
            { id: 'C', text: question.incorrect_answers[1] },
            { id: 'D', text: question.incorrect_answers[2] }
          ].sort(() => Math.random() - 0.5);
          
          // Doğru cevabın hangi şıkta olduğunu bul
          const correctAnswerId = options.find(option => option.text === question.correct_answer).id;
          
          return {
            id: `q_${formattedQuestions.length + index + 1}`,
            text: question.question,
            type: 'çoktan_seçmeli',
            options: options,
            correctAnswer: correctAnswerId,
            explanation: `Doğru cevap: ${correctAnswerId}. ${question.correct_answer}`
          };
        });
        
        // Yerel veritabanından gelen sorularla API'den gelen soruları birleştir
        formattedQuestions = [...formattedQuestions, ...apiQuestions];
      }
      
      setQuestions(formattedQuestions);
      setActiveStep(2); // Sonraki adıma geç
      setSuccess('Sorular başarıyla oluşturuldu!');
      
      console.log('Oluşturulan sorular:', formattedQuestions);
    } catch (error) {
      console.error('Soru üretimi hatası:', error);
      setError('Sorular oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Save exam locally
  const saveExam = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Exam verisini hazırla
      const examToSave = {
        id: `exam_${Date.now()}`, // Benzersiz ID oluştur
        title: examData.title,
        description: examData.description,
        level: examData.level,
        subject: examData.subject,
        questions: questions,
        duration: examData.duration,
        createdAt: new Date().toISOString(),
        userId: localStorage.getItem('userId') || 'anonymous',
        isPublic: examData.isPublic // Görünürlük ayarını kaydet
      };
      
      // Mevcut sınavları localStorage'dan al
      const existingExams = JSON.parse(localStorage.getItem('savedExams') || '[]');
      
      // Yeni sınavı ekle
      existingExams.push(examToSave);
      
      // localStorage'a kaydet
      localStorage.setItem('savedExams', JSON.stringify(existingExams));
      
      console.log('Sınav yerel olarak kaydedildi:', examToSave);
      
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
  
  // Export to PDF using html2pdf (client-side)
  const exportToPDF = async () => {
    setLoading(true);
    setError('');
    
    try {
      // html2pdf kütüphanesini dinamik olarak yükle
      const html2pdf = (await import('html2pdf.js')).default;
      
      // Sınav içeriğini HTML olarak oluştur
      const examContent = document.createElement('div');
      examContent.innerHTML = `
        <h1>${examData.title}</h1>
        <p>Konu: ${examData.subject} | Seviye: ${examData.level} | Süre: ${examData.duration} dakika</p>
        <p>Açıklama: ${examData.description}</p>
        <h2>Sorular</h2>
      `;
      
      // Soruları ekle
      questions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.innerHTML = `
          <h3>${index + 1}. ${question.text}</h3>
          <ul>
            ${question.options ? question.options.map(option => `<li>${option}</li>`).join('') : ''}
          </ul>
          <p style="color: green;">Doğru Cevap: ${question.correctAnswer}</p>
          ${question.explanation ? `<p>Açıklama: ${question.explanation}</p>` : ''}
        `;
        examContent.appendChild(questionDiv);
      });
      
      // PDF oluşturma seçenekleri
      const options = {
        margin: 10,
        filename: `${examData.title.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      // HTML'i PDF'e dönüştür ve indir
      document.body.appendChild(examContent);
      await html2pdf().from(examContent).set(options).save();
      document.body.removeChild(examContent);
      
      setSuccess('PDF başarıyla oluşturuldu!');
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
      setError('PDF oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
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
                <FormControl fullWidth required>
                  <InputLabel id="subject-label">Konu</InputLabel>
                  <Select
                    labelId="subject-label"
                    id="subject"
                    name="subject"
                    value={examData.subject}
                    label="Konu"
                    onChange={handleChange}
                  >
                    {subjectOptions[examData.level]?.map((subject) => (
                      <MenuItem key={subject} value={subject}>
                        {subject}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
              <Grid item xs={12} sm={6}>
                <FormControl component="fieldset">
                  <Typography variant="subtitle1" gutterBottom>
                    Görünürlük
                  </Typography>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={examData.isPublic}
                          onChange={(e) => {
                            setExamData({
                              ...examData,
                              isPublic: e.target.checked
                            });
                          }}
                          name="isPublic"
                        />
                      }
                      label="Herkese Açık (Public)"
                    />
                  </FormGroup>
                </FormControl>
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
