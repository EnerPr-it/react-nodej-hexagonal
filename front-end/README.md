# Front-End - Social Network App

Aplicación web de red social desarrollada con **React** y **Vite**, que permite a los usuarios autenticarse, ver publicaciones y agregar comentarios de forma reactiva.

## 🚀 Características

- **Autenticación de usuarios** - Sistema de login seguro con Context API
- **Gestión de sesiones** - Logout y manejo de estado de usuario
- **Publicaciones** - Visualización de publicaciones con información del autor
- **Sistema de comentarios** - Ver comentarios existentes y agregar nuevos comentarios
- **Interfaz reactiva** - Actualizaciones en tiempo real sin recargar la página
- **Dockerizado** - Fácil despliegue con Docker y Docker Compose

## 📋 Requisitos previos

- Node.js (v16 o superior)
- npm o yarn
- Docker (opcional, para ejecutar en contenedor)

## 🛠️ Instalación

### Opción 1: Ejecución local

```bash
# Clonar el repositorio
git clone <repository-url>
cd front-end

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Opción 2: Con Docker

```bash
# Construir la imagen
docker build -t front-end:latest .

# Ejecutar el contenedor
docker run -p 5173:5173 front-end:latest

# O usar Docker Compose
docker-compose up --build
```

## 📁 Estructura del proyecto

```
front-end/
├── src/
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Punto de entrada
│   ├── context/
│   │   └── AuthContext.jsx  # Context de autenticación
│   └── pages/
│       ├── Home.jsx         # Página principal con publicaciones
│       └── Login.jsx        # Página de login
├── index.html               # HTML base
├── vite.config.js           # Configuración de Vite
├── package.json             # Dependencias del proyecto
├── Dockerfile               # Configuración Docker
└── docker-compose.yml       # Orquestación Docker
```

## 🔐 Autenticación

con jwt , context para la interfaces

## 📝 Publicaciones y Comentarios

### Ver publicaciones

Las publicaciones se cargan automáticamente desde el contexto de autenticación y se muestran en la página `Home.jsx`.

```jsx
{publicacionesActualizadas.map((publicacion) => (
    <div key={publicacion.publicacion_id}>
        <h3>Publicación #{publicacion.publicacion_id}</h3>
        <p>{publicacion.detalle}</p>
        {/* Comentarios aquí */}
    </div>
))}
```

### Agregar comentarios

La funcionalidad de comentarios es completamente **reactiva**:

- Escribe en el textarea
- El estado se actualiza en tiempo real
- Los comentarios se agregan inmediatamente a la lista
- Se asigna automáticamente tu ID de usuario



## 🎨 Estructura de datos

### Usuario
```json
{
  "id": 4,
  "email": "usuario@mail.com",
  "publicaciones": [...]
}
```

### Publicación
```json
{
  "publicacion_id": 7,
  "user_id": 1,
  "detalle": "Contenido de la publicación",
  "comentarios": [...]
}
```

### Comentario
```json
{
  "comentario_id": 5,
  "comentario": "Texto del comentario",
  "user_id": 4
}
```

## 📦 Dependencias principales

- **React** - Biblioteca UI
- **Vite** - Build tool y dev server
- **Context API** - Gestión de estado

## 🚀 Scripts disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview
```

## 🐳 Docker

El proyecto incluye configuración Docker para fácil despliegue:

```bash
# Build
docker build -t front-end:latest .

# Run
docker run -p 5173:5173 front-end:latest

# Docker Compose
docker-compose up
docker-compose down
```

## 🔄 Flujo de la aplicación

1. **Login** - Usuario se autentica en la página `Login.jsx`
2. **Home** - Se redirige a `Home.jsx` con datos del usuario
3. **Publicaciones** - Se cargan las publicaciones del usuario
4. **Comentarios** - Se pueden ver y agregar comentarios reactivamente
5. **Logout** - Usuario cierra sesión y vuelve al login

## 🛠️ Desarrollo

Para agregar nuevas funcionalidades:

1. Crear nuevas páginas en `src/pages/`
2. Agregar rutas en `src/App.jsx`
3. Usar el contexto de autenticación cuando sea necesario
4. Mantener la reactividad con hooks de React

## 📝 Notas

- Los comentarios se agregan localmente (sin persistencia en servidor)
- Para integración con backend, reemplazar el `console.log` en `handleAgregarComentario` con llamada a API
- Los IDs de comentarios se generan automáticamente

## 📧 Contacto

Para más información sobre el proyecto, contacta al equipo de desarrollo.

---

**Versión**: 1.0.0  
**Última actualización**: Febrero 2026
