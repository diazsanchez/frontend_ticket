# 🚀 COMANDOS RÁPIDOS - Frontend Sistema de Tickets

## 📦 Instalación (Primera vez)

```powershell
# Navegar a la carpeta del frontend
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\frontend"

# Limpiar caché si es necesario
npm cache clean --force

# Instalar todas las dependencias de Material UI y otras
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom

# Verificar instalación
npm list @mui/material axios react-router-dom
```

---

## 🏃 Ejecución Diaria

```powershell
# Terminal 1: Iniciar Backend (desde la carpeta NEST_TICKETS)
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\NEST_TICKETS"
npm run start:dev

# Terminal 2: Iniciar Frontend (desde la carpeta frontend)
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\frontend"
npm run dev
```

---

## 🔧 Comandos de Desarrollo

```powershell
# Iniciar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview

# Ver errores de linting
npm run lint
```

---

## 🧹 Mantenimiento

```powershell
# Limpiar node_modules y reinstalar
rm -r node_modules
npm install

# Limpiar caché de npm
npm cache clean --force

# Actualizar dependencias
npm update

# Ver dependencias instaladas
npm list --depth=0
```

---

## 🐛 Debugging

```powershell
# Ver logs detallados
npm run dev -- --debug

# Verificar versión de Node
node --version

# Verificar versión de NPM
npm --version

# Ver información del proyecto
npm info
```

---

## 📊 Información Útil

```powershell
# Ver puerto usado
netstat -ano | findstr :5173

# Ver procesos de Node
tasklist | findstr node

# Matar proceso en puerto 5173 (si está ocupado)
# 1. Encontrar el PID
netstat -ano | findstr :5173
# 2. Matar el proceso (reemplaza PID con el número)
taskkill /PID <PID> /F
```

---

## 🔑 Credenciales de Prueba

```
Usuario: admin
Contraseña: (la configurada en tu backend)
```

---

## 🌐 URLs

```
Frontend: http://localhost:5173
Backend: http://localhost:3000
API Base: http://localhost:3000/tickets
```

---

## 📁 Rutas de Navegación

```
Login:          /login
Dashboard:      /dashboard
Tickets:        /tickets
Detalle:        /tickets/1
Usuarios:       /usuarios      (solo admin)
Departamentos:  /departamentos (solo admin)
Categorías:     /categorias    (solo admin)
Etiquetas:      /etiquetas     (admin y agente)
```

---

## 🎨 Estructura de Archivos Importantes

```
frontend/
├── src/
│   ├── App.jsx           ← Configuración de rutas
│   ├── main.jsx          ← Punto de entrada
│   ├── theme.js          ← Colores de Colombina
│   ├── components/       ← Componentes reutilizables
│   ├── pages/            ← Páginas de la aplicación
│   └── services/         ← Servicios API
├── .env                  ← Variables de entorno
├── package.json          ← Dependencias
└── vite.config.js        ← Configuración de Vite
```

---

## ⚡ Atajos de Teclado (en el navegador)

```
F12                 - Abrir DevTools
Ctrl + Shift + I    - Inspeccionar elemento
Ctrl + Shift + C    - Seleccionar elemento
Ctrl + R            - Recargar página
Ctrl + Shift + R    - Recargar limpiando caché
```

---

## 🔍 Verificación Rápida

```powershell
# ¿El backend está corriendo?
curl http://localhost:3000

# ¿El frontend está compilando?
# Revisa la terminal donde corriste npm run dev

# ¿Hay errores?
# Abre la consola del navegador (F12)
```

---

## 📝 Modificaciones Rápidas

### Cambiar URL del backend
**Archivo**: `src/services/api.js`
```javascript
const API_BASE_URL = 'http://TU_URL:TU_PUERTO/tickets';
```

### Cambiar colores del tema
**Archivo**: `src/theme.js`
```javascript
primary: {
  main: '#1e3a8a', // Cambia este color
}
```

### Cambiar puerto del frontend
**Archivo**: `vite.config.js`
```javascript
server: {
  port: 5173, // Cambia este puerto
}
```

---

## 🆘 Comandos de Emergencia

```powershell
# Si nada funciona, reinicia todo:

# 1. Matar todos los procesos de Node
taskkill /F /IM node.exe

# 2. Limpiar caché
npm cache clean --force

# 3. Eliminar node_modules
rm -r node_modules

# 4. Reinstalar todo
npm install

# 5. Reinstalar Material UI
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom

# 6. Iniciar de nuevo
npm run dev
```

---

## 📞 Checklist de Inicio Rápido

Antes de comenzar cada día:

1. [ ] Backend corriendo en puerto 3000
2. [ ] Frontend listo para iniciar
3. [ ] Navegador actualizado
4. [ ] Credenciales de prueba a mano

```powershell
# Comando todo-en-uno (ejecutar en PowerShell)
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\frontend" ; npm run dev
```

---

## 💡 Tips Pro

1. **Usa dos terminales**: Una para backend, otra para frontend
2. **Mantén DevTools abierto**: Te ayuda a detectar errores rápido
3. **Guarda credenciales**: Anótalas para no buscarlas cada vez
4. **Revisa Network**: Para ver peticiones HTTP en tiempo real
5. **Usa localStorage**: Puedes ver y editar tokens manualmente

---

## 🎯 Comando Rápido de Inicio

```powershell
# Copia y pega esto en PowerShell para iniciar el frontend:
cd "c:\Users\maria\OneDrive\Escritorio\PG2 TICKETSsss\frontend" ; npm run dev
```

---

¡Listo para trabajar! 🚀
