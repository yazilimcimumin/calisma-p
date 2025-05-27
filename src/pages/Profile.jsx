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
  
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Avatar
            src={profileData.photoURL}
            sx={{ width: 80, height: 80, mr: 3 }}
          >
            {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
          </Avatar>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {profileData.name || 'Kullanıcı'}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {profileData.role === 'teacher' ? 'Öğretmen' : 'Öğrenci'}
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="profile tabs">
            <Tab label="Profil Bilgileri" icon={<PersonIcon />} iconPosition="start" />
            <Tab label="Şifre Değiştir" icon={<LockIcon />} iconPosition="start" />
          </Tabs>
        </Box>
        
        {error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}
        
        {success && (
          <Alert severity="success" sx={{ mt: 3 }}>
            {success}
          </Alert>
        )}
        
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
                >
                  {loading ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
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
