import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const Bubbles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    // Baloncuk özellikleri
    const bubbles = [];
    const bubbleCount = 20;
    const bubbleColors = ['rgba(25, 118, 210, 0.2)', 'rgba(156, 39, 176, 0.2)', 'rgba(0, 150, 136, 0.2)', 'rgba(255, 152, 0, 0.2)'];
    
    // Pencere boyutu değiştiğinde canvas'ı yeniden boyutlandır
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    window.addEventListener('resize', handleResize);
    
    // Baloncukları oluştur
    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * width,
        y: height + Math.random() * 100,
        radius: Math.random() * 30 + 10,
        speed: Math.random() * 2 + 0.5,
        color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
        opacity: Math.random() * 0.5 + 0.1
      });
    }
    
    // Animasyon döngüsü
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < bubbles.length; i++) {
        const bubble = bubbles[i];
        
        // Baloncuğu çiz
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = bubble.color;
        ctx.globalAlpha = bubble.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
        
        // Baloncuğu yukarı hareket ettir
        bubble.y -= bubble.speed;
        
        // Baloncuk ekranın üstüne çıktığında yeniden konumlandır
        if (bubble.y < -bubble.radius * 2) {
          bubble.y = height + bubble.radius;
          bubble.x = Math.random() * width;
        }
      }
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none'
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </Box>
  );
};

export default Bubbles;
