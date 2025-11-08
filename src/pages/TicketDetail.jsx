import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Divider,
  TextField,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/tickets';

// Helper function to get current user from localStorage
const getCurrentUser = () => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? JSON.parse(usuario) : null;
};

// Helper function to make API calls
const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem('access_token');
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  if (!response.ok) throw new Error('API Error');
  return response.json();
};

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [ticket, setTicket] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nuevoComentario, setNuevoComentario] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [
        ticketData,
        comentariosData,
        usuariosData,
        departamentosData,
        categoriasData,
      ] = await Promise.all([
        fetchAPI(`/tickets/${id}`),
        fetchAPI(`/comentarios?id_ticket=${id}`),
        fetchAPI('/usuarios'),
        fetchAPI('/departamentos'),
        fetchAPI('/categorias'),
      ]);
      setTicket(ticketData);
      setComentarios(comentariosData);
      setUsuarios(usuariosData);
      setDepartamentos(departamentosData);
      setCategorias(categoriasData);
      setError('');
    } catch {
      setError('Error al cargar el ticket');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const getUsuarioNombre = (id) => {
    const usuario = usuarios.find((u) => u.id === id);
    return usuario ? usuario.nombre_usuario : `Usuario ${id}`;
  };

  const getDepartamentoNombre = (id) => {
    const dept = departamentos.find((d) => d.id === id);
    return dept ? dept.nombre : `Departamento ${id}`;
  };

  const getCategoriaNombre = (id) => {
    const cat = categorias.find((c) => c.id === id);
    return cat ? cat.nombre : `Categoría ${id}`;
  };

  const handleEnviarComentario = async () => {
    if (!nuevoComentario.trim()) return;

    try {
      await fetchAPI('/comentarios', {
        method: 'POST',
        body: JSON.stringify({
          id_ticket: parseInt(id),
          id_usuario: currentUser.id,
          contenido: nuevoComentario,
          es_interno: false,
        }),
      });
      setNuevoComentario('');
      loadData();
    } catch {
      setError('Error al enviar comentario');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (!ticket) {
    return (
      <Box>
        <Alert severity="error">Ticket no encontrado</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 0 }}>
      <Box sx={{
        mb: 6,
        p: 4,
        borderRadius: 4,
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                mb: 1,
                background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Detalle del Ticket
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              Información completa del ticket #{id}
            </Typography>
          </Box>
          <Button
            startIcon={<BackIcon />}
            onClick={() => navigate('/tickets')}
            sx={{
              borderRadius: 3,
              px: 3,
              py: 1.5,
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              '&:hover': {
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Volver a Tickets
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.1)'
          }}
          onClose={() => setError('')}
        >
          {error}
        </Alert>
      )}

      <Paper sx={{
        p: 5,
        mb: 4,
        borderRadius: 4,
        border: '1px solid rgba(0, 0, 0, 0.05)',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={4}>
          <Box flex={1}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                mb: 2,
                fontSize: '2.25rem'
              }}
            >
              {ticket.titulo}
            </Typography>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="body1" color="text.secondary" fontWeight={500}>
                Ticket #{ticket.id}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                •
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Creado: {ticket.fecha_creacion}
              </Typography>
            </Box>
          </Box>
          <Box display="flex" gap={2}>
            <Chip
              label={ticket.prioridad}
              color={
                ticket.prioridad === 'alta'
                  ? 'error'
                  : ticket.prioridad === 'media'
                  ? 'warning'
                  : 'info'
              }
              sx={{
                fontWeight: 700,
                fontSize: '0.875rem',
                px: 2,
                py: 1,
                borderRadius: 3,
                textTransform: 'capitalize',
              }}
            />
            <Chip
              label={ticket.estado.replace('_', ' ')}
              color={
                ticket.estado === 'cerrado' || ticket.estado === 'resuelto'
                  ? 'success'
                  : ticket.estado === 'en_progreso'
                  ? 'warning'
                  : 'info'
              }
              sx={{
                fontWeight: 700,
                fontSize: '0.875rem',
                px: 2,
                py: 1,
                borderRadius: 3,
                textTransform: 'capitalize',
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ my: 4, borderColor: 'rgba(0, 0, 0, 0.08)' }} />

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: 'grey.50',
              border: '1px solid rgba(0, 0, 0, 0.05)',
            }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Creador
              </Typography>
              <Typography variant="h6" fontWeight={600} color="text.primary">
                {getUsuarioNombre(ticket.id_usuario_creador)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: 'grey.50',
              border: '1px solid rgba(0, 0, 0, 0.05)',
            }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Asignado a
              </Typography>
              <Typography variant="h6" fontWeight={600} color="text.primary">
                {ticket.id_usuario_asignado
                  ? getUsuarioNombre(ticket.id_usuario_asignado)
                  : 'Sin asignar'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: 'grey.50',
              border: '1px solid rgba(0, 0, 0, 0.05)',
            }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Departamento
              </Typography>
              <Typography variant="h6" fontWeight={600} color="text.primary">
                {getDepartamentoNombre(ticket.id_departamento)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: 'grey.50',
              border: '1px solid rgba(0, 0, 0, 0.05)',
            }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Categoría
              </Typography>
              <Typography variant="h6" fontWeight={600} color="text.primary">
                {getCategoriaNombre(ticket.id_categoria)}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(0, 0, 0, 0.08)' }} />

        <Box sx={{
          p: 4,
          borderRadius: 3,
          bgcolor: 'grey.50',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Descripción
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.7, color: 'text.primary' }}>
            {ticket.descripcion}
          </Typography>
        </Box>
      </Paper>

      <Paper sx={{
        p: 5,
        borderRadius: 4,
        border: '1px solid rgba(0, 0, 0, 0.05)',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 2
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: 3,
                bgcolor: 'primary.main',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              💬
            </Box>
            Comentarios
            <Chip
              label={`${comentarios.length}`}
              size="small"
              sx={{
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                fontWeight: 700,
              }}
            />
          </Typography>
        </Box>

        {comentarios.length === 0 ? (
          <Box sx={{
            textAlign: 'center',
            py: 8,
            px: 4,
            borderRadius: 3,
            bgcolor: 'grey.50',
            border: '2px dashed rgba(0, 0, 0, 0.1)',
          }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No hay comentarios aún
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sé el primero en comentar sobre este ticket
            </Typography>
          </Box>
        ) : (
          <Box sx={{ mb: 4 }}>
            {comentarios.map((comentario) => (
              <Card key={comentario.id} sx={{
                mb: 3,
                borderRadius: 3,
                border: '1px solid rgba(0, 0, 0, 0.05)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                  transform: 'translateY(-2px)',
                }
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Box sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '1rem',
                      }}>
                        {getUsuarioNombre(comentario.id_usuario).charAt(0).toUpperCase()}
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                          {getUsuarioNombre(comentario.id_usuario)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {comentario.fecha_creacion}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Typography variant="body1" sx={{ lineHeight: 1.6, color: 'text.primary' }}>
                    {comentario.contenido}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        <Divider sx={{ my: 4, borderColor: 'rgba(0, 0, 0, 0.08)' }} />

        <Box sx={{
          p: 4,
          borderRadius: 3,
          bgcolor: 'grey.50',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: 'text.primary' }}>
            Agregar Comentario
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Escribe tu comentario aquí..."
            value={nuevoComentario}
            onChange={(e) => setNuevoComentario(e.target.value)}
            sx={{
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                bgcolor: 'white',
              }
            }}
          />
          <Button
            variant="contained"
            startIcon={<SendIcon />}
            onClick={handleEnviarComentario}
            disabled={!nuevoComentario.trim()}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(30, 58, 138, 0.3)',
              '&:hover': {
                boxShadow: '0 8px 20px rgba(30, 58, 138, 0.4)',
                transform: 'translateY(-2px)',
              },
              '&:disabled': {
                bgcolor: 'grey.300',
                color: 'grey.500',
              },
            }}
          >
            Enviar Comentario
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default TicketDetail;
