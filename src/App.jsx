import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Departamentos from './pages/Departamentos';
import Categorias from './pages/Categorias';
import Etiquetas from './pages/Etiquetas';
import Tickets from './pages/Tickets';
import TicketDetail from './pages/TicketDetail';
import Perfil from './pages/Perfil';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Ruta de login pública */}
          <Route path="/login" element={<Login />} />

          {/* Rutas protegidas */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="tickets/:id" element={<TicketDetail />} />
            <Route path="perfil" element={<Perfil />} />
            
            {/* Rutas solo para admin */}
            <Route
              path="usuarios"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Usuarios />
                </ProtectedRoute>
              }
            />
            <Route
              path="departamentos"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Departamentos />
                </ProtectedRoute>
              }
            />
            <Route
              path="categorias"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Categorias />
                </ProtectedRoute>
              }
            />
            
            {/* Rutas para admin y agente */}
            <Route
              path="etiquetas"
              element={
                <ProtectedRoute allowedRoles={['admin', 'agente']}>
                  <Etiquetas />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Ruta por defecto */}
          <Route
            path="*"
            element={
              localStorage.getItem('access_token') ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
