# 📋 INSTRUCCIONES DE INSTALACIÓN - Sistema de Tickets Frontend

## ⚠️ IMPORTANTE: Problema de Espacio en Disco

Durante la creación del proyecto se detectó un problema de espacio en disco que impidió la instalación completa de las dependencias de Material UI.

## ✅ Pasos a Seguir (Una vez liberado espacio en disco)

### 1. Limpiar Caché de NPM
```powershell
npm cache clean --force
```

### 2. Instalar Dependencias de Material UI
```powershell
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\frontend"
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom
```

### 3. Verificar Instalación
```powershell
npm list @mui/material @emotion/react axios react-router-dom
```

### 4. Iniciar el Frontend
```powershell
npm run dev
```

## 📦 Dependencias Necesarias

El proyecto requiere las siguientes dependencias adicionales:

```json
{
  "@mui/material": "^6.x.x",
  "@emotion/react": "^11.x.x",
  "@emotion/styled": "^11.x.x",
  "@mui/icons-material": "^6.x.x",
  "axios": "^1.x.x",
  "react-router-dom": "^7.x.x"
}
```

## 🎯 Estructura Creada

Se han creado los siguientes archivos y componentes:

### Servicios (src/services/)
- ✅ `api.js` - Configuración de Axios con interceptores
- ✅ `authService.js` - Servicio de autenticación
- ✅ `usuariosService.js` - Gestión de usuarios
- ✅ `departamentosService.js` - Gestión de departamentos
- ✅ `categoriasService.js` - Gestión de categorías
- ✅ `etiquetasService.js` - Gestión de etiquetas
- ✅ `ticketsService.js` - Gestión de tickets
- ✅ `comentariosService.js` - Gestión de comentarios

### Componentes (src/components/)
- ✅ `Layout.jsx` - Layout principal con sidebar y header
- ✅ `ProtectedRoute.jsx` - Protección de rutas según autenticación y roles

### Páginas (src/pages/)
- ✅ `Login.jsx` - Página de inicio de sesión
- ✅ `Dashboard.jsx` - Dashboard con estadísticas
- ✅ `Usuarios.jsx` - CRUD de usuarios (solo admin)
- ✅ `Departamentos.jsx` - CRUD de departamentos (solo admin)
- ✅ `Categorias.jsx` - CRUD de categorías (solo admin)
- ✅ `Etiquetas.jsx` - CRUD de etiquetas (admin y agente)
- ✅ `Tickets.jsx` - Lista y gestión de tickets
- ✅ `TicketDetail.jsx` - Detalle de ticket con comentarios

### Configuración
- ✅ `theme.js` - Tema personalizado con colores de Colombina
- ✅ `App.jsx` - Configuración de rutas
- ✅ `main.jsx` - Punto de entrada
- ✅ `.env` - Variables de entorno
- ✅ `README.md` - Documentación completa

## 🎨 Características Implementadas

### Autenticación y Seguridad
- ✅ Login con JWT
- ✅ Almacenamiento en localStorage (token y usuario)
- ✅ Interceptor para agregar token a todas las peticiones
- ✅ Interceptor para redirección automática en 401
- ✅ Protección de rutas por autenticación
- ✅ Protección de rutas por roles

### Gestión de Roles
- **Admin**: Acceso total (usuarios, departamentos, categorías, etiquetas, tickets)
- **Agente**: Etiquetas y tickets
- **Técnico**: Tickets
- **Usuario**: Tickets propios

### Interfaz de Usuario
- ✅ Material UI como framework de componentes
- ✅ Tema personalizado con colores azules de Colombina
- ✅ Sidebar con navegación
- ✅ Header con información de usuario
- ✅ Diseño responsive
- ✅ Tablas para listados
- ✅ Diálogos modales para formularios
- ✅ Chips de estado y prioridad con colores
- ✅ Alertas de error y éxito

### Funcionalidades por Módulo

#### Dashboard
- Estadísticas de tickets (total, abiertos, en progreso, cerrados)
- Lista de tickets recientes
- Cards con iconos representativos

#### Usuarios (Admin)
- Crear, editar y eliminar usuarios
- Gestión de roles y estado activo/inactivo
- Chips de colores para roles

#### Departamentos (Admin)
- CRUD completo de departamentos
- Descripción de cada departamento

#### Categorías (Admin)
- CRUD completo de categorías
- Asociación con departamentos
- Muestra nombre del departamento (no solo ID)

#### Etiquetas (Admin y Agente)
- CRUD completo de etiquetas
- Selector de color
- Vista previa en tiempo real

#### Tickets
- Listado completo de tickets
- Crear nuevo ticket
- Editar ticket existente
- Ver detalle de ticket
- Asignar tickets a usuarios
- Cambiar estado y prioridad
- Muestra nombres en lugar de IDs:
  - Nombre de usuario creador
  - Nombre de usuario asignado
  - Nombre de departamento
  - Nombre de categoría

#### Detalle de Ticket
- Información completa del ticket
- Chips de estado y prioridad
- Sección de comentarios
- Agregar nuevos comentarios
- Historial de comentarios con usuario y fecha

## 🔧 Configuración Backend

Asegúrate de que tu backend esté corriendo en `http://localhost:3000` y tenga CORS habilitado:

```typescript
// En tu main.ts de NestJS
app.enableCors({
  origin: 'http://localhost:5173',
  credentials: true,
});
```

## 🎨 Personalización de Colores

El tema está configurado con los colores de Colombina:

```javascript
// src/theme.js
primary: {
  main: '#1e3a8a',    // Azul oscuro principal
  light: '#3b5fb8',   // Azul claro
  dark: '#0f1f5c',    // Azul muy oscuro
}
```

Si necesitas ajustar los colores, edita el archivo `src/theme.js`.

## 🔄 Flujo de Trabajo

1. Usuario accede a la aplicación
2. Es redirigido a `/login` si no está autenticado
3. Ingresa credenciales
4. El sistema valida y almacena token + datos de usuario
5. Es redirigido al dashboard
6. Puede navegar según su rol
7. Al cerrar sesión, se limpia localStorage y redirecciona a login

## 🐛 Solución de Problemas Comunes

### Error: Module not found '@mui/material'
**Solución**: Instalar dependencias de Material UI
```powershell
npm install @mui/material @emotion/react @emotion/styled
```

### Error: Cannot find module 'axios'
**Solución**: Instalar axios
```powershell
npm install axios
```

### Error: Cannot find module 'react-router-dom'
**Solución**: Instalar react-router-dom
```powershell
npm install react-router-dom
```

### Error de CORS
**Solución**: Configurar CORS en el backend para permitir `http://localhost:5173`

### Token expirado
El sistema maneja automáticamente la expiración y redirige al login

## 📝 Credenciales de Prueba

Utiliza las credenciales configuradas en tu backend, por ejemplo:
- Usuario: `admin`
- Contraseña: (la que hayas configurado)

## 🚀 Siguiente Paso

Una vez instaladas las dependencias, ejecuta:

```powershell
npm run dev
```

Y accede a `http://localhost:5173` en tu navegador.

## 📞 Soporte

Si encuentras problemas:
1. Verifica que el backend esté corriendo
2. Revisa la consola del navegador para errores
3. Verifica la configuración de CORS
4. Asegúrate de tener espacio en disco suficiente
