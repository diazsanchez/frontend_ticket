import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  ConfirmationNumber as TicketIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  Category as CategoryIcon,
  Label as LabelIcon,
  Logout as LogoutIcon,
  AccountCircle,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 260;

// Helper function to get current user from localStorage
const getCurrentUser = () => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? JSON.parse(usuario) : null;
};

const Layout = () => {
  const navigate = useNavigate();
  const usuario = getCurrentUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const userAvatar = localStorage.getItem('userAvatar') || null;

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Tickets', icon: <TicketIcon />, path: '/tickets' },
    { text: 'Usuarios', icon: <PeopleIcon />, path: '/usuarios', roles: ['admin'] },
    { text: 'Departamentos', icon: <BusinessIcon />, path: '/departamentos', roles: ['admin'] },
    { text: 'Categorías', icon: <CategoryIcon />, path: '/categorias', roles: ['admin'] },
    { text: 'Etiquetas', icon: <LabelIcon />, path: '/etiquetas', roles: ['admin', 'agente'] },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const drawer = (
    <Box sx={{ height: '100%', bgcolor: '#1e3a8a' }}>
      <Toolbar
        sx={{
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          py: 3,
          px: 2.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <TicketIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Typography variant="h6" noWrap sx={{ fontWeight: 700 }}>
            Sistema Tickets
          </Typography>
        </Box>
        <Typography variant="caption" sx={{ opacity: 0.85, ml: 6.5 }}>
          Gestión de Soporte
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
      <List sx={{ px: 1.5, pt: 2 }}>
        {menuItems.map((item) => {
          // Filtrar por roles si el item tiene roles definidos
          if (item.roles && !item.roles.includes(usuario?.rol)) {
            return null;
          }

          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  color: 'rgba(255,255,255,0.85)',
                  py: 1.5,
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: 500,
                    fontSize: '0.95rem'
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
          backdropFilter: 'blur(10px)',
          backgroundImage: 'none',
        }}
      >
        <Toolbar sx={{ minHeight: 80 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 2,
              display: { sm: 'none' },
              '&:hover': {
                bgcolor: 'rgba(0, 0, 0, 0.04)',
              }
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                fontSize: '1.25rem'
              }}
            >
              Sistema de Tickets
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.875rem',
                mt: 0.5
              }}
            >
              Bienvenido, {usuario?.nombre_usuario}
            </Typography>
          </Box>
          <IconButton
            onClick={handleMenuOpen}
            sx={{
              p: 1,
              '&:hover': {
                bgcolor: 'rgba(0, 0, 0, 0.04)',
              }
            }}
          >
            <Avatar
              src={userAvatar || undefined}
              sx={{
                bgcolor: 'primary.main',
                width: 48,
                height: 48,
                fontWeight: 700,
                fontSize: '1.25rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                border: '3px solid white',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                }
              }}
            >
              {!userAvatar && usuario?.nombre_usuario?.charAt(0)?.toUpperCase()}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              elevation: 0,
              sx: {
                minWidth: 280,
                overflow: 'visible',
                borderRadius: 3,
                mt: 2,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                '&:before': {
                  content: '""',
                  display: 'block',
                  position: 'absolute',
                  top: 0,
                  right: 20,
                  width: 12,
                  height: 12,
                  bgcolor: 'background.paper',
                  transform: 'translateY(-50%) rotate(45deg)',
                  zIndex: 0,
                  borderLeft: '1px solid rgba(0, 0, 0, 0.08)',
                  borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                },
              },
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem
              disabled
              sx={{
                py: 2,
                px: 3,
                '&.Mui-disabled': {
                  opacity: 1,
                },
                bgcolor: 'rgba(0, 0, 0, 0.02)',
                borderRadius: 2,
                mb: 1,
              }}
            >
              <ListItemIcon sx={{ minWidth: 50 }}>
                <Avatar
                  src={userAvatar || undefined}
                  sx={{
                    bgcolor: 'primary.main',
                    width: 40,
                    height: 40,
                    fontSize: '1rem',
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  }}
                >
                  {!userAvatar && usuario?.nombre_usuario?.charAt(0)?.toUpperCase()}
                </Avatar>
              </ListItemIcon>
              <ListItemText>
                <Typography variant="body1" fontWeight={700} sx={{ color: 'text.primary' }}>
                  {usuario?.nombre_usuario}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                  {usuario?.rol}
                </Typography>
              </ListItemText>
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate('/perfil');
              }}
              sx={{
                py: 2,
                px: 3,
                borderRadius: 2,
                mx: 1,
                mb: 0.5,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: 'primary.lighter',
                  transform: 'translateX(4px)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <AccountCircle sx={{ color: 'primary.main', fontSize: '1.25rem' }} />
              </ListItemIcon>
              <ListItemText>
                <Typography variant="body1" fontWeight={600} sx={{ color: 'text.primary' }}>
                  Mi Perfil
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Gestionar mi cuenta
                </Typography>
              </ListItemText>
            </MenuItem>
            <MenuItem
              onClick={handleLogout}
              sx={{
                py: 2,
                px: 3,
                borderRadius: 2,
                mx: 1,
                mt: 0.5,
                color: 'error.main',
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: 'error.lighter',
                  transform: 'translateX(4px)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <LogoutIcon sx={{ color: 'error.main', fontSize: '1.25rem' }} />
              </ListItemIcon>
              <ListItemText>
                <Typography variant="body1" fontWeight={600}>
                  Cerrar Sesión
                </Typography>
                <Typography variant="caption" color="error.main" sx={{ opacity: 0.8 }}>
                  Salir del sistema
                </Typography>
              </ListItemText>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 10,
          bgcolor: 'background.default',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
