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
  Chip,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/tickets';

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
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
  }
  
  return response.json();
};

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUsuario, setEditingUsuario] = useState(null);
  const [dialogKey, setDialogKey] = useState(0);
  const [formData, setFormData] = useState({
    nombre_usuario: '',
    correo_electronico: '',
    contrasena_hash: '',
    rol: 'usuario',
    activo: true,
  });

  useEffect(() => {
    loadUsuarios();
  }, []);

  useEffect(() => {
    // Limpiar formulario cuando se cierra el diálogo
    if (!openDialog) {
      console.log('Diálogo cerrado - limpiando formulario');
      setFormData({
        nombre_usuario: '',
        correo_electronico: '',
        contrasena_hash: '',
        rol: 'usuario',
        activo: true,
      });
      setEditingUsuario(null);
    }
  }, [openDialog]);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await fetchAPI('/usuarios');
      setUsuarios(data);
      setError('');
    } catch {
      setError('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (usuario = null) => {
    // Incrementar el key para forzar recreación del Dialog
    setDialogKey(prev => prev + 1);
    
    if (usuario) {
      console.log('Editando usuario:', usuario);
      setEditingUsuario(usuario);
      setFormData({
        nombre_usuario: usuario.nombre_usuario,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
        activo: usuario.activo,
        contrasena_hash: '',
      });
    } else {
      console.log('Nuevo usuario - limpiando campos');
      setEditingUsuario(null);
      setFormData({
        nombre_usuario: '',
        correo_electronico: '',
        contrasena_hash: '',
        rol: 'usuario',
        activo: true,
      });
    }
    
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingUsuario(null);
    setFormData({
      nombre_usuario: '',
      correo_electronico: '',
      contrasena_hash: '',
      rol: 'usuario',
      activo: true,
    });
  };

  const handleSubmit = async () => {
    try {
      // Validar campos requeridos
      if (!formData.nombre_usuario || !formData.correo_electronico) {
        setError('Nombre de usuario y correo electrónico son obligatorios');
        return;
      }

      if (!editingUsuario && !formData.contrasena_hash) {
        setError('La contraseña es obligatoria para nuevos usuarios');
        return;
      }

      if (editingUsuario) {
        // No enviar contraseña si está vacía en edición
        const dataToUpdate = { ...formData };
        if (!dataToUpdate.contrasena_hash) {
          delete dataToUpdate.contrasena_hash;
        }
        await fetchAPI(`/usuarios/${editingUsuario.id}`, {
          method: 'PATCH',
          body: JSON.stringify(dataToUpdate),
        });
      } else {
        await fetchAPI('/usuarios', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
      }
      setError('');
      loadUsuarios();
      handleCloseDialog();
    } catch (err) {
      console.error('Error al guardar:', err);
      setError(`Error al guardar usuario: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await fetchAPI(`/usuarios/${id}`, { method: 'DELETE' });
        loadUsuarios();
      } catch {
        setError('Error al eliminar usuario');
      }
    }
  };

  const getRolColor = (rol) => {
    switch (rol) {
      case 'admin':
        return 'error';
      case 'agente':
        return 'warning';
      case 'tecnico':
        return 'info';
      default:
        return 'default';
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
              Usuarios
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              Gestión de usuarios del sistema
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
            Nuevo Usuario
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
              <TableCell>Usuario</TableCell>
              <TableCell>Correo</TableCell>
              <TableCell>Rol</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {usuarios.map((usuario) => (
              <TableRow
                key={usuario.id}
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
                    #{usuario.id}
                  </Typography>
                </TableCell>
                <TableCell>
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
                      {usuario.nombre_usuario.charAt(0).toUpperCase()}
                    </Box>
                    <Typography variant="body1" fontWeight={600} color="text.primary">
                      {usuario.nombre_usuario}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {usuario.correo_electronico}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={usuario.rol}
                    color={getRolColor(usuario.rol)}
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
                    label={usuario.activo ? 'Activo' : 'Inactivo'}
                    color={usuario.activo ? 'success' : 'default'}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      fontSize: '0.75rem',
                    }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog(usuario)}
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
                      onClick={() => handleDelete(usuario.id)}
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
        maxWidth="sm"
        fullWidth
        key={dialogKey}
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
          {editingUsuario ? 'Editar Usuario' : 'Nuevo Usuario'}
        </DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          {console.log('Renderizando Dialog con formData:', formData)}
          <TextField
            fullWidth
            label="Nombre de Usuario"
            value={formData.nombre_usuario || ''}
            onChange={(e) =>
              setFormData({ ...formData, nombre_usuario: e.target.value })
            }
            margin="normal"
            required
            autoComplete="off"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            fullWidth
            label="Correo Electrónico"
            type="email"
            value={formData.correo_electronico || ''}
            onChange={(e) =>
              setFormData({ ...formData, correo_electronico: e.target.value })
            }
            margin="normal"
            required
            autoComplete="off"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            fullWidth
            label="Contraseña"
            type="password"
            value={formData.contrasena_hash || ''}
            onChange={(e) =>
              setFormData({ ...formData, contrasena_hash: e.target.value })
            }
            margin="normal"
            required={!editingUsuario}
            helperText={editingUsuario ? 'Dejar en blanco para no cambiar' : ''}
            autoComplete="new-password"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
          <TextField
            fullWidth
            select
            label="Rol"
            value={formData.rol}
            onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
            margin="normal"
            SelectProps={{
              native: true,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          >
            <option value="usuario">Usuario</option>
            <option value="tecnico">Técnico</option>
            <option value="agente">Agente</option>
            <option value="admin">Administrador</option>
          </TextField>
          <TextField
            fullWidth
            select
            label="Estado"
            value={formData.activo ? 'true' : 'false'}
            onChange={(e) =>
              setFormData({ ...formData, activo: e.target.value === 'true' })
            }
            margin="normal"
            SelectProps={{
              native: true,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          >
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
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

export default Usuarios;
