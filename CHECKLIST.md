# ✅ CHECKLIST DE VERIFICACIÓN - Frontend Sistema de Tickets

## 📋 Antes de Iniciar

### Requisitos Previos
- [ ] Node.js instalado (v18 o superior)
- [ ] NPM instalado
- [ ] Espacio en disco suficiente (mínimo 500MB libres)
- [ ] Backend corriendo en puerto 3000

---

## 🔧 Instalación

### 1. Limpieza (Si es necesario)
- [ ] Ejecutar `npm cache clean --force`
- [ ] Verificar espacio en disco disponible

### 2. Instalación de Dependencias
- [ ] `npm install @mui/material`
- [ ] `npm install @emotion/react`
- [ ] `npm install @emotion/styled`
- [ ] `npm install @mui/icons-material`
- [ ] `npm install axios`
- [ ] `npm install react-router-dom`

### 3. Verificación de Instalación
- [ ] Ejecutar `npm list @mui/material axios react-router-dom`
- [ ] Verificar que no haya errores en package.json

---

## 🎨 Configuración

### Variables de Entorno
- [ ] Archivo `.env` existe
- [ ] Variable `VITE_API_BASE_URL` configurada correctamente
- [ ] URL del backend es accesible

### Backend
- [ ] Backend está corriendo
- [ ] CORS está configurado para `http://localhost:5173`
- [ ] Endpoint `/tickets/usuarios/login` responde

---

## 🚀 Ejecución

### Inicio del Frontend
- [ ] Ejecutar `npm run dev`
- [ ] No hay errores de compilación
- [ ] El servidor inicia en puerto 5173
- [ ] Abrir `http://localhost:5173` en el navegador

---

## 🧪 Pruebas Funcionales

### Login
- [ ] Página de login carga correctamente
- [ ] Se pueden ingresar credenciales
- [ ] Botón de login funciona
- [ ] Al hacer login exitoso, redirecciona al dashboard
- [ ] El token se guarda en localStorage
- [ ] Los datos del usuario se guardan en localStorage

### Dashboard
- [ ] Carga el dashboard después del login
- [ ] Muestra nombre del usuario en el header
- [ ] Muestra estadísticas de tickets
- [ ] Las tarjetas muestran números correctos
- [ ] La lista de tickets recientes aparece

### Navegación
- [ ] El sidebar aparece correctamente
- [ ] Los links del menú funcionan
- [ ] El menú se adapta al rol del usuario
- [ ] El menú es responsive en móvil

### Usuarios (Admin)
- [ ] La página carga si eres admin
- [ ] Muestra la lista de usuarios
- [ ] El botón "Nuevo Usuario" abre el diálogo
- [ ] Se puede crear un usuario
- [ ] Se puede editar un usuario
- [ ] Se puede eliminar un usuario (con confirmación)
- [ ] Los roles se muestran con chips de colores

### Departamentos (Admin)
- [ ] La página carga correctamente
- [ ] Muestra la lista de departamentos
- [ ] Se pueden crear departamentos
- [ ] Se pueden editar departamentos
- [ ] Se pueden eliminar departamentos

### Categorías (Admin)
- [ ] La página carga correctamente
- [ ] Muestra la lista de categorías
- [ ] **Muestra el nombre del departamento** (no solo ID)
- [ ] Se pueden crear categorías
- [ ] El selector de departamento funciona
- [ ] Se pueden editar y eliminar categorías

### Etiquetas (Admin/Agente)
- [ ] La página carga correctamente
- [ ] Muestra la lista de etiquetas
- [ ] El selector de color funciona
- [ ] La vista previa del chip funciona
- [ ] Se pueden crear etiquetas con colores
- [ ] Se pueden editar y eliminar etiquetas

### Tickets
- [ ] La página de tickets carga
- [ ] Muestra la lista de todos los tickets
- [ ] **Muestra nombres de usuarios** (no IDs)
- [ ] **Muestra nombre del departamento** (no ID)
- [ ] Los chips de estado tienen colores correctos
- [ ] Los chips de prioridad tienen colores correctos
- [ ] El botón "Nuevo Ticket" funciona
- [ ] Se puede crear un ticket
- [ ] El selector de departamento funciona
- [ ] El selector de categoría funciona
- [ ] El selector de usuario asignado funciona
- [ ] Se puede editar un ticket
- [ ] Se puede eliminar un ticket

### Detalle de Ticket
- [ ] Al hacer clic en un ticket, abre el detalle
- [ ] Muestra toda la información del ticket
- [ ] **Muestra nombres de usuarios** (creador y asignado)
- [ ] **Muestra nombre del departamento**
- [ ] **Muestra nombre de la categoría**
- [ ] Muestra los comentarios existentes
- [ ] **Los comentarios muestran nombre de usuario**
- [ ] Se puede agregar un nuevo comentario
- [ ] El botón "Volver" funciona
- [ ] Los chips de estado y prioridad se ven correctamente

### Protección de Rutas
- [ ] Si no estás logueado, redirecciona a login
- [ ] Si no tienes el rol adecuado, no puedes acceder
- [ ] Las rutas de admin solo son accesibles para admins
- [ ] El menú solo muestra opciones permitidas por rol

### Cierre de Sesión
- [ ] El menú de usuario aparece al hacer clic en el avatar
- [ ] La opción "Cerrar Sesión" está visible
- [ ] Al cerrar sesión, limpia localStorage
- [ ] Redirecciona al login
- [ ] No se puede volver atrás sin login

---

## 🎨 Verificación Visual

### Colores
- [ ] El tema usa colores azules de Colombina
- [ ] El color primario es azul oscuro (#1e3a8a)
- [ ] Los botones principales son azul oscuro
- [ ] El sidebar tiene el color correcto

### Diseño
- [ ] Las tablas se ven bien formateadas
- [ ] Los diálogos se centran correctamente
- [ ] Los botones tienen iconos
- [ ] Los chips tienen colores apropiados
- [ ] El diseño es responsive
- [ ] No hay elementos cortados o mal alineados

### Iconos
- [ ] Todos los iconos cargan correctamente
- [ ] Los iconos del menú aparecen
- [ ] Los iconos de acciones (editar, eliminar) aparecen
- [ ] El avatar del usuario aparece

---

## 🐛 Verificación de Errores

### Consola del Navegador
- [ ] No hay errores rojos en la consola
- [ ] No hay warnings críticos
- [ ] Las peticiones HTTP se completan
- [ ] No hay errores 404

### Red (Network)
- [ ] Las peticiones al backend se completan
- [ ] El token se envía en las peticiones
- [ ] Las respuestas tienen status 200
- [ ] No hay errores CORS

---

## 📝 Funcionalidades Especiales Verificadas

### Mostrar Nombres en lugar de IDs
- [ ] ✅ En Categorías: Muestra nombre del departamento
- [ ] ✅ En Tickets (lista): Muestra nombres de usuarios
- [ ] ✅ En Tickets (lista): Muestra nombre de departamento
- [ ] ✅ En Detalle de Ticket: Muestra todos los nombres
- [ ] ✅ En Comentarios: Muestra nombre del usuario

### Manejo de Roles
- [ ] ✅ Admin ve todas las opciones del menú
- [ ] ✅ Agente ve tickets y etiquetas
- [ ] ✅ Técnico solo ve tickets
- [ ] ✅ Usuario ve tickets
- [ ] ✅ Las rutas protegidas funcionan correctamente

### Autenticación
- [ ] ✅ El token se almacena en localStorage
- [ ] ✅ Los datos de usuario se almacenan en localStorage
- [ ] ✅ El token se envía en cada petición
- [ ] ✅ Si el token expira, redirecciona a login
- [ ] ✅ Al cerrar sesión, se limpia todo

---

## 🎯 Resultado Final

### Si todos los checks están marcados:
✅ **¡El frontend está 100% funcional!**

### Si hay checks sin marcar:
- Revisa la sección correspondiente
- Consulta `INSTALACION.md` para ayuda
- Verifica la consola del navegador
- Revisa que el backend esté respondiendo

---

## 📞 Problemas Comunes

### El frontend no inicia
**Revisar**:
- [ ] Dependencias instaladas
- [ ] No hay errores en package.json
- [ ] Puerto 5173 está libre

### No se conecta al backend
**Revisar**:
- [ ] Backend está corriendo
- [ ] URL en `.env` es correcta
- [ ] CORS configurado en backend
- [ ] No hay firewall bloqueando

### No puedo hacer login
**Revisar**:
- [ ] Credenciales correctas
- [ ] Backend responde en `/tickets/usuarios/login`
- [ ] Formato de respuesta es correcto
- [ ] Consola del navegador para errores

### Las páginas no cargan
**Revisar**:
- [ ] Estás logueado
- [ ] Tienes el rol necesario
- [ ] Backend responde a los endpoints
- [ ] No hay errores en la consola

---

## ✨ Tips Finales

1. **Usa las herramientas de desarrollo del navegador** (F12)
2. **Revisa la pestaña Network** para ver las peticiones
3. **Revisa la pestaña Console** para ver errores
4. **Revisa localStorage** para ver token y usuario
5. **Prueba con diferentes roles** para verificar permisos

---

¡Buena suerte con tu sistema de tickets! 🚀
