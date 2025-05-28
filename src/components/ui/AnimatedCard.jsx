import React from 'react';
import { Card, CardContent, CardActions, CardMedia, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

// Framer Motion ile animasyonlu bir kart bileşeni
const MotionCard = styled(motion(Card))(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease-in-out',
  overflow: 'hidden',
  boxShadow: '0 8px 40px -12px rgba(0,0,0,0.2)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 70px -12px rgba(0,0,0,0.3)',
  },
}));

const AnimatedCard = ({ 
  title, 
  description, 
  image, 
  actions, 
  chips, 
  onClick,
  delay = 0,
  ...props 
}) => {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: delay,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.03,
        transition: { duration: 0.2 } 
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {image && (
        <CardMedia
          component="img"
          height="140"
          image={image}
          alt={title}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography 
          variant="h6" 
          component="h2" 
          gutterBottom
          sx={{ 
            fontWeight: 'bold',
            position: 'relative',
            display: 'inline-block',
            '&::after': {
              content: '""',
              position: 'absolute',
              width: '40%',
              height: '2px',
              bottom: '-4px',
              left: '0',
              backgroundColor: 'primary.main',
              transition: 'width 0.3s ease',
            },
            '&:hover::after': {
              width: '100%',
            }
          }}
        >
          {title}
        </Typography>
        
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        )}
        
        {chips && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            {chips}
          </div>
        )}
      </CardContent>
      
      {actions && (
        <CardActions>
          {actions}
        </CardActions>
      )}
    </MotionCard>
  );
};

export default AnimatedCard;
