import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup,
  sendEmailVerification,
  onAuthStateChanged
} from 'firebase/auth';

// Firebase yapılandırması
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Firebase uygulamasını başlat
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// E-posta ve şifre ile kayıt ol
export const registerWithEmailAndPassword = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // E-posta doğrulama gönder
    await sendEmailVerification(user);
    
    // Kullanıcı adını profil bilgilerine ekle (gerçek uygulamada veritabanına kaydedilir)
    // await updateProfile(user, { displayName: name });
    
    return { success: true, user, message: 'Kayıt başarılı! Lütfen e-postanızı kontrol edin ve hesabınızı doğrulayın.' };
  } catch (error) {
    console.error("Kayıt hatası:", error);
    let errorMessage = 'Kayıt sırasında bir hata oluştu.';
    
    switch (error.code) {
      case 'auth/email-already-in-use':
        errorMessage = 'Bu e-posta adresi zaten kullanılıyor.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Geçersiz e-posta adresi.';
        break;
      case 'auth/weak-password':
        errorMessage = 'Şifre çok zayıf. En az 6 karakter kullanın.';
        break;
      default:
        errorMessage = `Kayıt hatası: ${error.message}`;
    }
    
    return { success: false, error: errorMessage };
  }
};

// E-posta ve şifre ile giriş yap
export const loginWithEmailAndPassword = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error("Giriş hatası:", error);
    let errorMessage = 'Giriş sırasında bir hata oluştu.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Bu e-posta adresine sahip bir kullanıcı bulunamadı.';
        break;
      case 'auth/wrong-password':
        errorMessage = 'Yanlış şifre.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Geçersiz e-posta adresi.';
        break;
      case 'auth/user-disabled':
        errorMessage = 'Bu kullanıcı hesabı devre dışı bırakılmış.';
        break;
      default:
        errorMessage = `Giriş hatası: ${error.message}`;
    }
    
    return { success: false, error: errorMessage };
  }
};

// Google ile giriş yap
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { success: true, user: result.user };
  } catch (error) {
    console.error("Google ile giriş hatası:", error);
    return { success: false, error: `Google ile giriş hatası: ${error.message}` };
  }
};

// Çıkış yap
export const logout = async () => {
  try {
    await signOut(auth);
    return { success: true, message: 'Başarıyla çıkış yapıldı.' };
  } catch (error) {
    console.error("Çıkış hatası:", error);
    return { success: false, error: `Çıkış hatası: ${error.message}` };
  }
};

// Kullanıcı durumunu izle
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Mevcut kullanıcıyı al
export const getCurrentUser = () => {
  return auth.currentUser;
};

export default auth;
