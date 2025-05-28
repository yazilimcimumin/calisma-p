import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

// Framer Motion ile animasyonlu buton bileşeni
const MotionButton = styled(motion(Button))(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  zIndex: 1,
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    zIndex: -1,
    transform: 'scaleX(0)',
    transformOrigin: 'right',
    transition: 'transform 0.3s ease-out'
  },
  '&:hover::after': {
    transform: 'scaleX(1)',
    transformOrigin: 'left'
  }
}));

const AnimatedButton = ({ children, ...props }) => {
  return (
    <MotionButton
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      {...props}
    >
      {children}
    </MotionButton>
  );
};

export default AnimatedButton;
