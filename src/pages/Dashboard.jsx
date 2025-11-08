import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import {
  ConfirmationNumber as TicketIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/tickets';

// Helper function to get current user from localStorage
const getCurrentUser = () => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? JSON.parse(usuario) : null;
};

// Helper function to make API calls
const fetchAPI = async (endpoint) => {
  const token = localStorage.getItem('access_token');
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error('API Error');
  return response.json();
};

const Dashboard = () => {
  const currentUser = getCurrentUser();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    abiertos: 0,
    enProgreso: 0,
    cerrados: 0,
  });

  const calculateStats = useCallback((ticketsData) => {
    const newStats = {
      total: ticketsData.length,
      abiertos: ticketsData.filter((t) => t.estado === 'abierto').length,
      enProgreso: ticketsData.filter((t) => t.estado === 'en_progreso').length,
      cerrados: ticketsData.filter(
        (t) => t.estado === 'cerrado' || t.estado === 'resuelto'
      ).length,
    };
    setStats(newStats);
  }, []);

  const loadTickets = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchAPI('/tickets');
      setTickets(data);
      calculateStats(data);
    } catch {
      // Error silencioso
    } finally {
      setLoading(false);
    }
  }, [calculateStats]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const StatCard = ({ title, value, icon, color }) => (
    <Card 
      elevation={0}
      sx={{
        background: 'white',
        borderRadius: 3,
        border: '1px solid #e5e7eb',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
          borderColor: `${color}.main`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography 
              sx={{ 
                color: 'text.secondary', 
                fontSize: '0.875rem',
                fontWeight: 500,
                mb: 1,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {title}
            </Typography>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 700,
                color: 'text.primary'
              }}
            >
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: `${color}.main`,
              borderRadius: '16px',
              width: 64,
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 16px ${color === 'primary' ? 'rgba(30, 58, 138, 0.2)' : 
                         color === 'info' ? 'rgba(59, 130, 246, 0.2)' :
                         color === 'warning' ? 'rgba(245, 158, 11, 0.2)' :
                         'rgba(16, 185, 129, 0.2)'}`,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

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
          Dashboard
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            mb: 2
          }}
        >
          Bienvenido de nuevo, {currentUser?.nombre_usuario}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            fontSize: '1.1rem',
            lineHeight: 1.6
          }}
        >
          Aquí tienes un resumen general del estado de los tickets en el sistema.
        </Typography>
      </Box>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total de Tickets"
            value={stats.total}
            icon={<TicketIcon sx={{ fontSize: 36, color: 'white' }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Abiertos"
            value={stats.abiertos}
            icon={<TrendingUpIcon sx={{ fontSize: 36, color: 'white' }} />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="En Progreso"
            value={stats.enProgreso}
            icon={<ScheduleIcon sx={{ fontSize: 36, color: 'white' }} />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Cerrados"
            value={stats.cerrados}
            icon={<CheckCircleIcon sx={{ fontSize: 36, color: 'white' }} />}
            color="success"
          />
        </Grid>
      </Grid>

      <Paper
        elevation={0}
        sx={{
          p: 5,
          borderRadius: 4,
          border: '1px solid rgba(0, 0, 0, 0.05)',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h5"
            gutterBottom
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
              <TicketIcon sx={{ fontSize: 28 }} />
            </Box>
            Tickets Recientes
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: '1rem',
              ml: 7
            }}
          >
            Últimos tickets registrados en el sistema
          </Typography>
        </Box>
        {tickets.slice(0, 5).map((ticket) => (
          <Box
            key={ticket.id}
            sx={{
              py: 3,
              px: 4,
              mb: 2,
              borderRadius: 3,
              border: '1px solid rgba(0, 0, 0, 0.05)',
              background: 'white',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                bgcolor: '#f8fafc',
                borderColor: 'primary.light',
                transform: 'translateX(8px) scale(1.01)',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.12)',
              },
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box flex={1}>
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{
                    mb: 1,
                    color: 'text.primary',
                    fontSize: '1.1rem'
                  }}
                >
                  {ticket.titulo}
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                  >
                    Ticket #{ticket.id}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.85rem'
                    }}
                  >
                    • {ticket.fecha_creacion}
                  </Typography>
                </Box>
              </Box>
              <Box display="flex" gap={2} alignItems="center">
                <Typography
                  variant="caption"
                  sx={{
                    px: 3,
                    py: 1,
                    borderRadius: 3,
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    bgcolor:
                      ticket.prioridad === 'alta'
                        ? 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)'
                        : ticket.prioridad === 'media'
                        ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
                        : 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    color:
                      ticket.prioridad === 'alta'
                        ? '#dc2626'
                        : ticket.prioridad === 'media'
                        ? '#d97706'
                        : '#2563eb',
                    border: '1px solid',
                    borderColor:
                      ticket.prioridad === 'alta'
                        ? '#fca5a5'
                        : ticket.prioridad === 'media'
                        ? '#fcd34d'
                        : '#93c5fd',
                  }}
                >
                  {ticket.prioridad?.toUpperCase()}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default Dashboard;
