import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, updateProfile, updateEmail, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  TextField,
  Avatar,
  Grid,
  Divider,
  Alert,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Tabs,
  Tab
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';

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

const Profile = ({ user }) => {
  const navigate = useNavigate();
  const auth = getAuth();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [reauthDialogOpen, setReauthDialogOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  
  // Profile form state
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    role: '',
    photoURL: ''
  });
  
  // Password form state
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  
  // Load user data
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.displayName || '',
        email: user.email || '',
        role: 'teacher', // This would come from your backend
        photoURL: user.photoURL || ''
      });
    }
  }, [user]);
  
  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
    setSuccess('');
  };
  
  // Handle profile form change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };
  
  // Handle password form change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value
    });
  };
  
  // Update profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // Check if email has changed
      if (profileData.email !== user.email) {
        // Need to reauthenticate before changing email
        setReauthDialogOpen(true);
        setLoading(false);
        return;
      }
      
      // Update display name
      if (profileData.name !== user.displayName) {
        await updateProfile(auth.currentUser, {
          displayName: profileData.name
        });
      }
      
      // Update profile in backend
      // In a real implementation, we would call our API
      // For now, we'll simulate an API call
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Profil bilgileriniz başarıyla güncellendi.');
    } catch (error) {
      console.error('Profil güncelleme hatası:', error);
      setError('Profil güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Update password
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    // Validate passwords
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Şifreler eşleşmiyor.');
      setLoading(false);
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır.');
      setLoading(false);
      return;
    }
    
    try {
      // Need to reauthenticate before changing password
      setReauthDialogOpen(true);
    } catch (error) {
      console.error('Şifre güncelleme hatası:', error);
      setError('Şifre güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };
  
  // Reauthenticate and complete the update
  const handleReauthenticate = async () => {
    setLoading(true);
    
    try {
      // Create credential
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email,
        currentPassword
      );
      
      // Reauthenticate
      await reauthenticateWithCredential(auth.currentUser, credential);
      
      // If we're updating email
      if (tabValue === 0 && profileData.email !== user.email) {
        await updateEmail(auth.currentUser, profileData.email);
      }
      
      // If we're updating password
      if (tabValue === 1) {
        await updatePassword(auth.currentUser, passwordData.newPassword);
        
        // Clear password fields
        setPasswordData({
          newPassword: '',
          confirmPassword: ''
        });
      }
      
      setSuccess(tabValue === 0 ? 'Profil bilgileriniz başarıyla güncellendi.' : 'Şifreniz başarıyla güncellendi.');
      setReauthDialogOpen(false);
      setCurrentPassword('');
    } catch (error) {
      console.error('Yeniden kimlik doğrulama hatası:', error);
      
      if (error.code === 'auth/wrong-password') {
        setError('Mevcut şifreniz yanlış.');
      } else {
        setError('İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  // Kullanıcı adından avatar harfi oluştur
  const getInitials = (name) => {
    if (!name) return 'K';
    const nameParts = name.split(' ');
    if (nameParts.length > 1) {
      return `${nameParts[0].charAt(0)}${nameParts[1].charAt(0)}`.toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  };

  // Rastgele bir arka plan rengi oluştur (kullanıcı ID'sine bağlı)
  const getAvatarColor = (userId) => {
    if (!userId) return '#1976d2'; // Varsayılan mavi
    
    const colors = [
      '#1976d2', // Mavi
      '#9c27b0', // Mor
      '#2e7d32', // Yeşil
      '#d32f2f', // Kırmızı
      '#ed6c02', // Turuncu
      '#0288d1', // Açık mavi
      '#7b1fa2', // Koyu mor
      '#c2185b', // Pembe
    ];
    
    // Kullanıcı ID'sinden basit bir hash oluştur
    const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper sx={{ p: 3, borderRadius: 2, boxShadow: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          {profileData.photoURL ? (
            <Avatar 
              src={profileData.photoURL} 
              alt={profileData.name}
              sx={{ width: 100, height: 100, mr: 3, boxShadow: 2 }}
            />
          ) : (
            <Avatar 
              sx={{ 
                width: 100, 
                height: 100, 
                mr: 3, 
                bgcolor: getAvatarColor(user?.uid || 'default'),
                fontSize: '2.5rem',
                fontWeight: 'bold',
                boxShadow: 2
              }}
            >
              {getInitials(profileData.name)}
            </Avatar>
          )}
          <Box>
            <Typography variant="h4" component="h1" fontWeight="bold">
              {profileData.name || 'Kullanıcı'}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
              {profileData.email}
            </Typography>
            <Chip 
              label={profileData.role === 'teacher' ? 'Öğretmen' : 'Öğrenci'} 
              color="primary" 
              variant="outlined" 
              size="small"
            />
          </Box>
        </Box>
        
        {/* Hata veya başarı mesajları */}
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            aria-label="profile tabs"
            variant="fullWidth"
            indicatorColor="primary"
            textColor="primary"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 'bold',
                transition: 'all 0.3s',
                '&:hover': {
                  color: 'primary.main',
                  opacity: 1,
                },
              },
            }}
          >
            <Tab 
              icon={<PersonIcon />} 
              label="Profil Bilgileri" 
              id="simple-tab-0" 
              aria-controls="simple-tabpanel-0" 
              iconPosition="start"
            />
            <Tab 
              icon={<LockIcon />} 
              label="Şifre Değiştir" 
              id="simple-tab-1" 
              aria-controls="simple-tabpanel-1" 
              iconPosition="start"
            />
          </Tabs>
        </Box>
        
        <TabPanel value={tabValue} index={0}>
          <Box component="form" onSubmit={handleUpdateProfile} noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="name"
                  label="Ad Soyad"
                  name="name"
                  value={profileData.name}
                  onChange={handleProfileChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="email"
                  label="E-posta Adresi"
                  name="email"
                  type="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  helperText="E-posta adresinizi değiştirmek için mevcut şifrenizi girmeniz gerekecektir."
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="photoURL"
                  label="Profil Resmi URL"
                  name="photoURL"
                  value={profileData.photoURL}
                  onChange={handleProfileChange}
                  helperText="Profil resminiz için bir URL girin (isteğe bağlı)."
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  disabled={loading}
                  sx={{ 
                    mt: 2, 
                    py: 1.2, 
                    px: 3, 
                    borderRadius: 2,
                    boxShadow: 2,
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: 4,
                    }
                  }}
                >
                  {loading ? (
                    <>
                      <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                      Kaydediliyor...
                    </>
                  ) : 'Değişiklikleri Kaydet'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <Box component="form" onSubmit={handleUpdatePassword} noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="newPassword"
                  label="Yeni Şifre"
                  name="newPassword"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="confirmPassword"
                  label="Yeni Şifre (Tekrar)"
                  name="confirmPassword"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  disabled={loading}
                >
                  {loading ? 'Kaydediliyor...' : 'Şifreyi Değiştir'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>
      </Paper>
      
      {/* Reauthentication Dialog */}
      <Dialog open={reauthDialogOpen} onClose={() => setReauthDialogOpen(false)}>
        <DialogTitle>Kimlik Doğrulama Gerekli</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {tabValue === 0 
              ? 'E-posta adresinizi değiştirmek için lütfen mevcut şifrenizi girin.' 
              : 'Şifrenizi değiştirmek için lütfen mevcut şifrenizi girin.'}
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            id="currentPassword"
            label="Mevcut Şifre"
            type="password"
            fullWidth
            variant="outlined"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            setReauthDialogOpen(false);
            setCurrentPassword('');
          }}>
            İptal
          </Button>
          <Button 
            onClick={handleReauthenticate} 
            disabled={!currentPassword || loading}
          >
            {loading ? 'İşleniyor...' : 'Devam Et'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Profile;
