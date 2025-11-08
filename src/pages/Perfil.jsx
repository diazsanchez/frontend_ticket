import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Avatar,
  IconButton,
  Alert,
  Grid,
  Divider,
} from '@mui/material';
import {
  PhotoCamera as PhotoCameraIcon,
  Person as PersonIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

// Helper function to get current user from localStorage
const getCurrentUser = () => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? JSON.parse(usuario) : null;
};

const Perfil = () => {
  const currentUser = getCurrentUser();
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [formData] = useState({
    nombre_usuario: currentUser?.nombre_usuario || '',
    correo_electronico: currentUser?.correo_electronico || '',
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('La imagen no debe superar los 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
        // Guardar en localStorage temporalmente
        localStorage.setItem('userAvatar', reader.result);
        setSuccess('Foto actualizada correctamente');
      };
      reader.readAsDataURL(file);
    }
  };

  // Cargar avatar guardado
  useEffect(() => {
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
      setAvatarPreview(savedAvatar);
    }
  }, []);

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: 900, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            color: 'text.primary',
            mb: 1,
            fontSize: { xs: '1.75rem', sm: '2rem' }
          }}
        >
          Mi Perfil
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontSize: { xs: '0.9rem', sm: '1rem' }
          }}
        >
          Personaliza tu experiencia
        </Typography>
      </Box>

      {/* Card Principal */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid #e5e7eb',
        }}
      >
        {/* Banner Superior */}
        <Box
          sx={{
            height: { xs: 120, sm: 160 },
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
          }}
        >
          {/* Avatar Flotante */}
          <Box
            sx={{
              position: 'absolute',
              bottom: { xs: -50, sm: -60 },
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <Avatar
                sx={{
                  width: { xs: 100, sm: 120, md: 140 },
                  height: { xs: 100, sm: 120, md: 140 },
                  bgcolor: 'primary.main',
                  color: 'white',
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
                  fontWeight: 700,
                  border: { xs: '4px solid white', sm: '6px solid white' },
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                }}
                src={avatarPreview || undefined}
              >
                {currentUser?.nombre_usuario?.charAt(0).toUpperCase()}
              </Avatar>
              <input
                accept="image/*"
                style={{ display: 'none' }}
                id="avatar-upload"
                type="file"
                onChange={handleAvatarChange}
              />
              <label htmlFor="avatar-upload">
                <IconButton
                  component="span"
                  sx={{
                    position: 'absolute',
                    bottom: 5,
                    right: 5,
                    bgcolor: 'primary.main',
                    color: 'white',
                    width: 42,
                    height: 42,
                    '&:hover': {
                      bgcolor: 'primary.dark',
                      transform: 'scale(1.1)',
                    },
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <PhotoCameraIcon />
                </IconButton>
              </label>
            </Box>
          </Box>
        </Box>

        {/* Contenido */}
        <Box sx={{ pt: { xs: 7, sm: 8, md: 9 }, pb: { xs: 3, sm: 4 }, px: { xs: 2, sm: 3, md: 4 } }}>
          {/* Nombre y Rol */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography 
              variant="h5" 
              fontWeight={700} 
              gutterBottom
              sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}
            >
              {currentUser?.nombre_usuario}
            </Typography>
            <Box
              sx={{
                display: 'inline-block',
                px: 2,
                py: 0.5,
                borderRadius: 2,
                bgcolor: 'primary.main',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              {currentUser?.rol}
            </Box>
          </Box>

          {avatarPreview && (
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Button
                size="small"
                color="error"
                variant="outlined"
                onClick={() => {
                  setAvatarPreview(null);
                  localStorage.removeItem('userAvatar');
                }}
                startIcon={<CloseIcon />}
              >
                Eliminar Foto
              </Button>
            </Box>
          )}

          <Divider sx={{ my: { xs: 2, sm: 3 } }} />

          {/* Información */}
          <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography 
              variant="h6" 
              fontWeight={600} 
              gutterBottom
              sx={{ 
                mb: { xs: 2, sm: 3 }, 
                textAlign: 'center',
                fontSize: { xs: '1.1rem', sm: '1.25rem' }
              }}
            >
              Información de la Cuenta
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                {success}
              </Alert>
            )}

            <Grid container spacing={{ xs: 2, sm: 3 }}>
              <Grid item xs={12}>
                <Box
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: 2,
                    bgcolor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}
                  >
                    Usuario
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                    <PersonIcon sx={{ mr: 1.5, color: 'primary.main' }} />
                    <Typography variant="body1" fontWeight={500}>
                      {formData.nombre_usuario}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Box
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: 2,
                    bgcolor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}
                  >
                    Correo Electrónico
                  </Typography>
                  <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                    {formData.correo_electronico}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <Typography variant="body2">
                    💡 Para modificar tu información de contacto, comunícate con el administrador del sistema.
                  </Typography>
                </Alert>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Perfil;
