import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Bubbles from './components/ui/Bubbles'
import { ThemeProvider } from './contexts/ThemeContext'
import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import './App.css'

// Layout components
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

// Auth components
import Login from './components/auth/Login'
import Register from './components/auth/Register'

// Page components
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreateExam from './pages/CreateExam'
import ViewExam from './pages/ViewExam'
import TakeExam from './pages/TakeExam'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

// Firebase configuration
const firebaseConfig = {
  // These will be replaced with actual values from your Firebase project
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Fallback tema (ThemeContext çalışmazsa diye)
const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#9c27b0',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Protected route component
  const ProtectedRoute = ({ children }) => {
    if (loading) return <div>Yükleniyor...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
  };

  return (
    <ThemeProvider>
      {/* ThemeContext içinde MUI tema sağlayıcısı olduğu için burada tekrar kullanmıyoruz */}
      <Router>
        <Bubbles />
        <div className="app-container">
          <Header user={user} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard user={user} />
                </ProtectedRoute>
              } />
              <Route path="/create-exam" element={
                <ProtectedRoute>
                  <CreateExam user={user} />
                </ProtectedRoute>
              } />
              <Route path="/exams/:id" element={
                <ProtectedRoute>
                  <ViewExam user={user} />
                </ProtectedRoute>
              } />
              <Route path="/take-exam/:id" element={
                <ProtectedRoute>
                  <TakeExam user={user} />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile user={user} />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
