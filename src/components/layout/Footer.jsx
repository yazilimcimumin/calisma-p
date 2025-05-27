import { Box, Container, Typography, Link, Grid } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[200],
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Akıllı Yazılı Hazırlayıcı
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Öğretmenler ve öğrenciler için yapay zeka destekli sınav hazırlama ve çözme platformu.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Hızlı Bağlantılar
            </Typography>
            <Link href="/" color="inherit" display="block" sx={{ mb: 1 }}>
              Ana Sayfa
            </Link>
            <Link href="/dashboard" color="inherit" display="block" sx={{ mb: 1 }}>
              Panel
            </Link>
            <Link href="/create-exam" color="inherit" display="block" sx={{ mb: 1 }}>
              Sınav Oluştur
            </Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              İletişim
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sorularınız için bize ulaşın
            </Typography>
            <Link href="mailto:info@akillisinav.com" color="inherit" display="block" sx={{ mb: 1 }}>
              info@akillisinav.com
            </Link>
          </Grid>
        </Grid>
        <Box mt={3}>
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}{' '}
            <Link color="inherit" href="/">
              Akıllı Yazılı Hazırlayıcı
            </Link>
            {'. Tüm hakları saklıdır.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
