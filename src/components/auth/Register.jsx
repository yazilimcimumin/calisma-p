import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { registerWithEmailAndPassword, signInWithGoogle } from '../../services/auth';
import axios from 'axios';
import {
  Container,
  Box,
  Avatar,
  Typography,
  TextField,
  Button,
  Grid,
  Link,
  Alert,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  CircularProgress,
  Backdrop,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GoogleIcon from '@mui/icons-material/Google';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' // Default role
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();

  // Kayıt adımları
  const steps = ['Hesap Bilgileri', 'Doğrulama', 'Tamamlandı'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // E-posta ve şifre ile kayıt ol
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Form validation
    if (formData.password !== formData.confirmPassword) {
      return setError('Şifreler eşleşmiyor.');
    }
    
    if (formData.password.length < 6) {
      return setError('Şifre en az 6 karakter olmalıdır.');
    }
    
    setLoading(true);

    try {
      // Firebase ile kayıt ol
      const result = await registerWithEmailAndPassword(
        formData.name,
        formData.email, 
        formData.password
      );
      
      if (result.success) {
        // Backend'e kullanıcı bilgilerini kaydet
        try {
          await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
            firebaseUid: result.user.uid,
            name: formData.name,
            email: formData.email,
            role: formData.role
          });
        } catch (backendError) {
          console.error('Backend kayıt hatası:', backendError);
          // Firebase'de kayıt başarılı olduğu için devam ediyoruz
        }
        
        setSuccess(true);
        setActiveStep(1); // Doğrulama adımına geç
        setTimeout(() => {
          setActiveStep(2); // Tamamlandı adımına geç
        }, 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error('Kayıt hatası:', error);
      setError('Kayıt olurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Google ile kayıt ol
  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    
    try {
      const result = await signInWithGoogle();
      if (result.success) {
        // Backend'e kullanıcı bilgilerini kaydet
        try {
          await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
            firebaseUid: result.user.uid,
            name: result.user.displayName || 'Google Kullanıcısı',
            email: result.user.email,
            role: 'student' // Varsayılan rol
          });
        } catch (backendError) {
          console.error('Backend kayıt hatası:', backendError);
          // Firebase'de kayıt başarılı olduğu için devam ediyoruz
        }
        
        setSuccess(true);
        setActiveStep(2); // Google ile girişte doğrulama gerekmediği için doğrudan tamamlandı adımına geç
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error('Google ile kayıt hatası:', error);
      setError('Google ile kayıt olurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      {/* Başarılı kayıt animasyonu */}
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, flexDirection: 'column', gap: 2 }}
        open={success}
      >
        {activeStep === 1 ? (
          <>
            <CircularProgress color="info" size={60} />
            <Typography variant="h6">E-posta adresinize doğrulama bağlantısı gönderildi!</Typography>
            <Avatar sx={{ m: 1, bgcolor: 'info.main', width: 56, height: 56 }}>
              <EmailIcon fontSize="large" />
            </Avatar>
          </>
        ) : (
          <>
            <CircularProgress color="success" size={60} />
            <Typography variant="h6">Kayıt işlemi başarılı! Yönlendiriliyorsunuz...</Typography>
            <Avatar sx={{ m: 1, bgcolor: 'success.main', width: 56, height: 56 }}>
              <CheckCircleIcon fontSize="large" />
            </Avatar>
          </>
        )}
      </Backdrop>
      
      <Paper elevation={3} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <PersonAddIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Akıllı Yazılı Hazırlayıcı'ya Kayıt Ol
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ width: '100%', my: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {error && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {error}
          </Alert>
        )}
        
        {activeStep === 0 && (
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1, width: '100%' }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  autoComplete="name"
                  name="name"
                  required
                  fullWidth
                  id="name"
                  label="Ad Soyad"
                  autoFocus
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="email"
                  label="E-posta Adresi"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  name="password"
                  label="Şifre"
                  type="password"
                  id="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  name="confirmPassword"
                  label="Şifre Tekrar"
                  type="password"
                  id="confirmPassword"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth disabled={loading}>
                  <InputLabel id="role-label">Rol</InputLabel>
                  <Select
                    labelId="role-label"
                    id="role"
                    name="role"
                    value={formData.role}
                    label="Rol"
                    onChange={handleChange}
                  >
                    <MenuItem value="student">Öğrenci</MenuItem>
                    <MenuItem value="teacher">Öğretmen</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
            >
              {loading ? 'Kayıt Olunuyor...' : 'E-posta ile Kayıt Ol'}
            </Button>
            
            <Divider sx={{ my: 2 }}>
              <Typography variant="body2" color="text.secondary">
                veya
              </Typography>
            </Divider>
            
            <Button
              fullWidth
              variant="outlined"
              color="primary"
              onClick={handleGoogleSignIn}
              disabled={loading}
              startIcon={<GoogleIcon />}
              sx={{ mb: 2 }}
            >
              Google ile Kayıt Ol
            </Button>
            
            <Grid container justifyContent="flex-end">
              <Grid item>
                <Link component={RouterLink} to="/login" variant="body2">
                  Zaten bir hesabınız var mı? Giriş yapın
                </Link>
              </Grid>
            </Grid>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default Register;
