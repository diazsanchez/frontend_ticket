# Frontend - Sistema de Tickets

Frontend desarrollado con React + Vite y Material UI para el sistema de gestión de tickets.

##  Características

-  Autenticación con JWT
-  Protección de rutas
-  Gestión de roles (Admin, Agente, Técnico, Usuario)
-  CRUD completo de Usuarios, Departamentos, Categorías, Etiquetas, Tickets y Comentarios
-  Dashboard con estadísticas
-  Interfaz responsive con Material UI
-  Colores basados en la identidad de Colombina

##  Instalación

 **IMPORTANTE**: Necesitas instalar las dependencias de Material UI:

```bash
cd frontend
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom
```

##  Configuración

El frontend está configurado para conectarse a `http://localhost:3000/tickets`. Si tu backend usa otro puerto, modifica `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:TU_PUERTO/tickets';
```

##  Ejecución

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

##  Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Layout principal con sidebar
│   │   └── ProtectedRoute.jsx  # Protección de rutas
│   ├── pages/
│   │   ├── Login.jsx           # Página de login
│   │   ├── Dashboard.jsx       # Dashboard principal
│   │   ├── Usuarios.jsx        # Gestión de usuarios
│   │   ├── Departamentos.jsx   # Gestión de departamentos
│   │   ├── Categorias.jsx      # Gestión de categorías
│   │   ├── Etiquetas.jsx       # Gestión de etiquetas
│   │   ├── Tickets.jsx         # Lista de tickets
│   │   └── TicketDetail.jsx    # Detalle de ticket
│   ├── services/               # Servicios API
│   ├── App.jsx                 # Componente principal
│   └── theme.js                # Tema de Material UI
```

##  Tema y Colores

Basado en los colores del logo de Colombina:
- **Primary**: `#1e3a8a` (Azul oscuro)
- **Secondary**: `#3b82f6` (Azul medio)

##  Roles y Permisos

- **Admin**: Acceso completo
- **Agente**: Gestión de etiquetas y tickets
- **Técnico**: Gestión de tickets
- **Usuario**: Visualización y creación de tickets propios

##  Rutas

- `/login` - Login (pública)
- `/dashboard` - Dashboard principal
- `/tickets` - Lista de tickets
- `/tickets/:id` - Detalle de ticket
- `/usuarios` - Gestión de usuarios (solo admin)
- `/departamentos` - Gestión de departamentos (solo admin)
- `/categorias` - Gestión de categorías (solo admin)
- `/etiquetas` - Gestión de etiquetas (admin y agente)
