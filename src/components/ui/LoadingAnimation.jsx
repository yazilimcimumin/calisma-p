import React from 'react';
import { Box, Typography, CircularProgress, Paper } from '@mui/material';
import { keyframes } from '@mui/system';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import QuizIcon from '@mui/icons-material/Quiz';

// Animasyon keyframes
const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-30px);
  }
  60% {
    transform: translateY(-15px);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const LoadingAnimation = ({ message = "Yükleniyor..." }) => {
  return (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 4, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 300,
        width: '100%',
        maxWidth: 600,
        margin: '0 auto',
        mt: 4,
        background: 'linear-gradient(145deg, #f0f0f0 0%, #e6f7ff 100%)',
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          mb: 3,
          '& > *': {
            mx: 2
          }
        }}
      >
        <SchoolIcon 
          color="primary" 
          fontSize="large" 
          sx={{ 
            animation: `${bounce} 2s infinite`,
            animationDelay: '0s' 
          }} 
        />
        <MenuBookIcon 
          color="secondary" 
          fontSize="large" 
          sx={{ 
            animation: `${bounce} 2s infinite`,
            animationDelay: '0.3s' 
          }} 
        />
        <QuizIcon 
          color="success" 
          fontSize="large" 
          sx={{ 
            animation: `${bounce} 2s infinite`,
            animationDelay: '0.6s' 
          }} 
        />
      </Box>
      
      <CircularProgress 
        size={60} 
        thickness={4} 
        sx={{ 
          mb: 2,
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          }
        }} 
      />
      
      <Typography 
        variant="h5" 
        component="div" 
        color="primary.main"
        sx={{ 
          fontWeight: 'bold',
          animation: `${fadeIn} 1.5s infinite alternate`,
          textAlign: 'center'
        }}
      >
        {message}
      </Typography>
      
      <Typography 
        variant="body2" 
        color="text.secondary"
        sx={{ 
          mt: 2,
          textAlign: 'center',
          maxWidth: '80%'
        }}
      >
        Akıllı Yazılı Hazırlayıcı ile sınavlarınızı kolayca oluşturun ve yönetin.
      </Typography>
      
      {/* Arka plan dekoratif elementler */}
      <Box 
        sx={{ 
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'rgba(25, 118, 210, 0.1)',
          animation: `${rotate} 10s linear infinite`
        }} 
      />
      
      <Box 
        sx={{ 
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'rgba(220, 0, 78, 0.1)',
          animation: `${rotate} 15s linear infinite reverse`
        }} 
      />
    </Paper>
  );
};

export default LoadingAnimation;
