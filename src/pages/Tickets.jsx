import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
  Chip,
  MenuItem,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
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

const Tickets = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [tickets, setTickets] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    prioridad: 'media',
    estado: 'abierto',
    id_usuario_creador: currentUser?.id || '',
    id_usuario_asignado: '',
    id_departamento: '',
    id_categoria: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ticketsData, usuariosData, departamentosData, categoriasData] =
        await Promise.all([
          fetchAPI('/tickets'),
          fetchAPI('/usuarios'),
          fetchAPI('/departamentos'),
          fetchAPI('/categorias'),
        ]);
      setTickets(ticketsData);
      setUsuarios(usuariosData);
      setDepartamentos(departamentosData);
      setCategorias(categoriasData);
      setError('');
    } catch {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const getUsuarioNombre = (id) => {
    const usuario = usuarios.find((u) => u.id === id);
    return usuario ? usuario.nombre_usuario : `ID: ${id}`;
  };

  const getDepartamentoNombre = (id) => {
    const dept = departamentos.find((d) => d.id === id);
    return dept ? dept.nombre : `ID: ${id}`;
  };


  const getPrioridadColor = (prioridad) => {
    switch (prioridad) {
      case 'alta':
        return 'error';
      case 'media':
        return 'warning';
      case 'baja':
        return 'info';
      default:
        return 'default';
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'abierto':
        return 'info';
      case 'en_progreso':
        return 'warning';
      case 'cerrado':
        return 'success';
      case 'resuelto':
        return 'success';
      default:
        return 'default';
    }
  };

  const handleOpenDialog = (ticket = null) => {
    if (ticket) {
      setEditingTicket(ticket);
      setFormData({
        titulo: ticket.titulo,
        descripcion: ticket.descripcion,
        prioridad: ticket.prioridad,
        estado: ticket.estado,
        id_usuario_creador: ticket.id_usuario_creador,
        id_usuario_asignado: ticket.id_usuario_asignado || '',
        id_departamento: ticket.id_departamento,
        id_categoria: ticket.id_categoria,
      });
    } else {
      setEditingTicket(null);
      setFormData({
        titulo: '',
        descripcion: '',
        prioridad: 'media',
        estado: 'abierto',
        id_usuario_creador: currentUser?.id || '',
        id_usuario_asignado: '',
        id_departamento: '',
        id_categoria: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTicket(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingTicket) {
        await fetchAPI(`/tickets/${editingTicket.id}`, {
          method: 'PATCH',
          body: JSON.stringify(formData),
        });
      } else {
        await fetchAPI('/tickets', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
      }
      loadData();
      handleCloseDialog();
    } catch {
      setError('Error al guardar ticket');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este ticket?')) {
      try {
        await fetchAPI(`/tickets/${id}`, { method: 'DELETE' });
        loadData();
      } catch {
        setError('Error al eliminar ticket');
      }
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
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
              Tickets
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              Gestión completa de tickets del sistema
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontSize: '1rem',
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(30, 58, 138, 0.3)',
              '&:hover': {
                boxShadow: '0 8px 20px rgba(30, 58, 138, 0.4)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Nuevo Ticket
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

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 4,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{
              bgcolor: 'grey.50',
              '& .MuiTableCell-head': {
                fontWeight: 700,
                fontSize: '0.875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                color: 'text.primary',
                borderBottom: '2px solid rgba(0, 0, 0, 0.08)',
              }
            }}>
              <TableCell>ID</TableCell>
              <TableCell>Título</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Prioridad</TableCell>
              <TableCell>Creador</TableCell>
              <TableCell>Asignado</TableCell>
              <TableCell>Departamento</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                sx={{
                  '&:hover': {
                    bgcolor: 'grey.50',
                    transform: 'scale(1.002)',
                    transition: 'all 0.2s ease',
                  },
                  '& .MuiTableCell-body': {
                    borderBottom: '1px solid rgba(0, 0, 0, 0.04)',
                    py: 2,
                  }
                }}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={600} color="text.secondary">
                    #{ticket.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight={600} color="text.primary">
                    {ticket.titulo}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={ticket.estado.replace('_', ' ')}
                    color={getEstadoColor(ticket.estado)}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      textTransform: 'capitalize',
                      fontSize: '0.75rem',
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={ticket.prioridad}
                    color={getPrioridadColor(ticket.prioridad)}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      textTransform: 'capitalize',
                      fontSize: '0.75rem',
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {getUsuarioNombre(ticket.id_usuario_creador)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {ticket.id_usuario_asignado
                      ? getUsuarioNombre(ticket.id_usuario_asignado)
                      : 'Sin asignar'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {getDepartamentoNombre(ticket.id_departamento)}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                    <IconButton
                      color="info"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                      sx={{
                        '&:hover': {
                          bgcolor: 'info.lighter',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <ViewIcon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog(ticket)}
                      sx={{
                        '&:hover': {
                          bgcolor: 'primary.lighter',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(ticket.id)}
                      sx={{
                        '&:hover': {
                          bgcolor: 'error.lighter',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 4,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          }
        }}
      >
        <DialogTitle sx={{
          pb: 1,
          '& .MuiTypography-root': {
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'text.primary',
          }
        }}>
          {editingTicket ? 'Editar Ticket' : 'Nuevo Ticket'}
        </DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          <TextField
            fullWidth
            label="Título"
            value={formData.titulo}
            onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
            margin="normal"
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            fullWidth
            label="Descripción"
            value={formData.descripcion}
            onChange={(e) =>
              setFormData({ ...formData, descripcion: e.target.value })
            }
            margin="normal"
            multiline
            rows={4}
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <Box display="flex" gap={2}>
            <TextField
              fullWidth
              select
              label="Prioridad"
              value={formData.prioridad}
              onChange={(e) =>
                setFormData({ ...formData, prioridad: e.target.value })
              }
              margin="normal"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
            >
              <MenuItem value="baja">Baja</MenuItem>
              <MenuItem value="media">Media</MenuItem>
              <MenuItem value="alta">Alta</MenuItem>
            </TextField>
            <TextField
              fullWidth
              select
              label="Estado"
              value={formData.estado}
              onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
              margin="normal"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
            >
              <MenuItem value="abierto">Abierto</MenuItem>
              <MenuItem value="en_progreso">En Progreso</MenuItem>
              <MenuItem value="resuelto">Resuelto</MenuItem>
              <MenuItem value="cerrado">Cerrado</MenuItem>
            </TextField>
          </Box>
          <TextField
            fullWidth
            select
            label="Departamento"
            value={formData.id_departamento}
            onChange={(e) =>
              setFormData({ ...formData, id_departamento: e.target.value })
            }
            margin="normal"
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          >
            {departamentos.map((dept) => (
              <MenuItem key={dept.id} value={dept.id}>
                {dept.nombre}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            select
            label="Categoría"
            value={formData.id_categoria}
            onChange={(e) =>
              setFormData({ ...formData, id_categoria: e.target.value })
            }
            margin="normal"
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          >
            {categorias.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.nombre}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            select
            label="Asignar a"
            value={formData.id_usuario_asignado}
            onChange={(e) =>
              setFormData({ ...formData, id_usuario_asignado: e.target.value })
            }
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          >
            <MenuItem value="">Sin asignar</MenuItem>
            {usuarios.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.nombre_usuario} ({user.rol})
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button
            onClick={handleCloseDialog}
            sx={{
              borderRadius: 3,
              px: 3,
              fontWeight: 600,
            }}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{
              borderRadius: 3,
              px: 4,
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(30, 58, 138, 0.3)',
              '&:hover': {
                boxShadow: '0 8px 20px rgba(30, 58, 138, 0.4)',
              },
            }}
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Tickets;
