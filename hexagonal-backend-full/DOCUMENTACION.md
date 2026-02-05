# Documentación del Proyecto - Hexagonal Backend

## 📋 Tabla de Contenidos
1. [Arquitectura](#arquitectura)
2. [Rutas API](#rutas-api)
3. [Socket.io](#socketio)
4. [Estructura de Carpetas](#estructura-de-carpetas)

---

## 🏗️ Arquitectura

Este proyecto implementa la **Arquitectura Hexagonal (Puertos y Adaptadores)**, que separa la lógica de negocio de los detalles de implementación.

### Capas de la Arquitectura

```
┌─────────────────────────────────────────────────┐
│         CAPA DE PRESENTACIÓN (HTTP)             │
│  Controllers → Routes → Middlewares             │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│      CAPA DE APLICACIÓN (BUSINESS LOGIC)        │
│  RegisterUser, LoginUser, HomeUser              │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│      CAPA DE DOMINIO (ENTITIES)                 │
│  User, Repositories Interfaces                  │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│    CAPA DE INFRAESTRUCTURA (ADAPTADORES)        │
│  PostgresUserRepository, JWT, PasswordHasher    │
└─────────────────────────────────────────────────┘
```

### Componentes Principales

#### **1. Domain Layer** (`domain/`)
- **Entities**: Define la estructura de datos (User)
- **Repositories**: Interfaces que definen los contratos

#### **2. Application Layer** (`application/`)
- **RegisterUser**: Caso de uso para registro
- **LoginUser**: Caso de uso para login
- **HomeUser**: Caso de uso para obtener datos del home

#### **3. Infrastructure Layer** (`infrastructure/`)
- **HTTP Controllers**: Manejan las peticiones HTTP
- **HTTP Routes**: Definen las rutas de la API
- **Repositories**: Implementación concreta con PostgreSQL
- **Security**: JWT y Hash de contraseñas
- **Sockets**: Comunicación en tiempo real

---

## 🛣️ Rutas API

### Base URL
```
http://localhost:4000/api
```

### 📌 Rutas de Autenticación

#### 1. **Registro de Usuario**
```
POST /api/auth/register
```
**Descripción**: Crea una nueva cuenta de usuario

**Body**:
```json
{
  "email": "usuario@example.com",
  "password": "contraseña123"
}
```

**Respuesta** (201):
```json
{
  "message": "User created"
}
```

**Errores**:
- `400`: Email ya registrado
- `500`: Error del servidor

---

#### 2. **Login**
```
POST /api/auth/login
```
**Descripción**: Autentica al usuario y devuelve un token JWT

**Body**:
```json
{
  "email": "usuario@example.com",
  "password": "contraseña123"
}
```

**Respuesta** (200):
```json
{
  "message": "Login ok"
}
```

**Cookies**: Se establece automáticamente
- `token`: JWT con autenticación (httpOnly, sameSite: lax, maxAge: 3600000ms)

**Errores**:
- `401`: Credenciales inválidas

---

#### 3. **Logout**
```
POST /api/auth/logout
```
**Descripción**: Cierra la sesión y elimina el token

**Respuesta** (200):
```json
{
  "message": "Logout ok"
}
```

---

### 📌 Rutas de Usuario

#### 4. **Obtener Datos del Home**
```
GET /api/home
```
**Descripción**: Obtiene el perfil del usuario y todas sus publicaciones con comentarios

**Headers Requeridos**:
- `Cookie`: token=JWT_TOKEN (automático)

**Respuesta** (200):
```json
{
  "id": 1,
  "email": "usuario@example.com",
  "publicaciones": [
    {
      "publicacion_id": 1,
      "user_id": 2,
      "detalle": "Contenido de la publicación",
      "comentarios": [
        {
          "comentario_id": 1,
          "comentario": "Texto del comentario",
          "user_id": 3
        }
      ]
    }
  ]
}
```

**Errores**:
- `401`: No autenticado (token faltante)
- `403`: Token inválido
- `404`: Usuario no encontrado

---

## 🔌 Socket.io

### Conexión
```javascript
import io from 'socket.io-client';
const socket = io('http://localhost:4000', {
  withCredentials: true
});
```

### Eventos del Servidor

#### 1. **Nuevo Comentario**
```javascript
// Escuchar comentarios en tiempo real
socket.on('comment-added', (data) => {
  console.log('Nuevo comentario:', data);
  // data: { comentario_id, comentario, user_id, ... }
});
```

#### 2. **Desconexión**
Se activa automáticamente cuando un usuario se desconecta.

### Eventos del Cliente

#### 1. **Enviar Comentario**
```javascript
socket.emit('nuevoComentario', {
  publicacionId: 1,
  comentario: 'Texto del comentario',
  user_id: 2,
  comentario_id: 1
});
```

---

## 📁 Estructura de Carpetas

```
backend/
├── src/
│   ├── app.js                          # Configuración de Express
│   ├── server.js                       # Punto de entrada, Socket.io
│   ├── seed.js                         # Script de inicialización de DB
│   │
│   ├── domain/
│   │   ├── entities/
│   │   │   └── User.js                 # Entidad de Usuario
│   │   └── repositories/
│   │       └── UserRepository.js       # Interfaz de repositorio
│   │
│   ├── application/
│   │   ├── auth/
│   │   │   ├── RegisterUser.js         # Caso de uso: Registro
│   │   │   └── LoginUser.js            # Caso de uso: Login
│   │   └── Home/
│   │       └── HomeUser.js             # Caso de uso: Home
│   │
│   └── infrastructure/
│       ├── db/
│       │   └── postgres.js             # Pool de conexión PostgreSQL
│       ├── http/
│       │   ├── controllers/
│       │   │   ├── AuthController.js   # Controlador de auth
│       │   │   └── HomeController.js   # Controlador de home
│       │   ├── middlewares/
│       │   │   └── auth.middleware.js  # Middleware JWT
│       │   └── routes/
│       │       ├── auth.routes.js      # Rutas de autenticación
│       │       └── home.routes.js      # Rutas de usuario
│       ├── repositories/
│       │   └── PostgresUserRepository.js # Implementación DB
│       ├── security/
│       │   ├── JwtService.js           # Servicio JWT
│       │   └── PasswordHasher.js       # Hash de contraseñas
│       └── sockets/
│           └── socketHandler.js        # Manejador de Socket.io
│
├── package.json
└── Dockerfile
```

---

## 🔐 Flujo de Autenticación

```
1. Cliente envía email + password
   ↓
2. RegisterUser/LoginUser valida credenciales
   ↓
3. PasswordHasher verifica contraseña
   ↓
4. JwtService genera token
   ↓
5. Token se envía en cookie (httpOnly)
   ↓
6. En siguientes requests, auth.middleware valida el token
```

---

## 🚀 Dependencias Principales

- **express**: Framework web
- **pg**: Driver PostgreSQL
- **jsonwebtoken**: Generación y verificación JWT
- **bcryptjs**: Hash seguro de contraseñas
- **socket.io**: Comunicación en tiempo real
- **cors**: Control de acceso cross-origin
- **cookie-parser**: Parseo de cookies

---

## 📊 Base de Datos

### Tablas Principales

**users**
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

**publicacion**
```sql
CREATE TABLE publicacion (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  detalle TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

**comentarios**
```sql
CREATE TABLE comentarios (
  id SERIAL PRIMARY KEY,
  publicacion_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  comentario TEXT,
  FOREIGN KEY (publicacion_id) REFERENCES publicacion(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 🔧 Configuración

### CORS
- **Origen permitido**: `http://localhost:5173`
- **Credenciales**: Activadas

### JWT
- **Expiración**: 1 hora
- **Tipo**: Bearer Token en cookies

### Socket.io
- **CORS**: Habilitado para `http://localhost:5173`
- **Transporte**: WebSocket

---

## 📝 Notas Importantes

1. **Arquitectura Limpia**: Cada capa tiene responsabilidades bien definidas
2. **Inyección de Dependencias**: Los repositorios se inyectan en los casos de uso
3. **Seguridad**: Las contraseñas se hashean y los tokens van en cookies HttpOnly
4. **Escalabilidad**: Socket.io permite comunicación bidireccional en tiempo real
5. **Separación de Responsabilidades**: Los controladores solo coordinan, la lógica está en la capa de aplicación

---

**Última actualización**: Febrero 2026
