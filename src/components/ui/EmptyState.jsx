import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import SchoolIcon from '@mui/icons-material/School';

const EmptyState = ({ 
  title = "Henüz sınav bulunamadı", 
  description = "Sınav oluşturmak için aşağıdaki butona tıklayabilirsiniz.", 
  buttonText = "Yeni Sınav Oluştur",
  buttonLink = "/create-exam",
  icon = <SchoolIcon sx={{ fontSize: 80, color: 'primary.light', mb: 2 }} />
}) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 300,
        borderRadius: 2,
        backgroundColor: 'background.paper',
        border: '1px dashed',
        borderColor: 'divider'
      }}
    >
      {icon}
      
      <Typography variant="h5" component="h2" gutterBottom align="center">
        {title}
      </Typography>
      
      <Typography 
        variant="body1" 
        color="text.secondary" 
        align="center"
        sx={{ mb: 3, maxWidth: '80%' }}
      >
        {description}
      </Typography>
      
      <Button
        component={RouterLink}
        to={buttonLink}
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
      >
        {buttonText}
      </Button>
    </Paper>
  );
};

export default EmptyState;
