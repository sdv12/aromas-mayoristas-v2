# 🚀 BACKEND API - DOCUMENTACIÓN

## ✅ IMPLEMENTACIÓN COMPLETADA

Backend completo con Next.js API Routes integrado en el proyecto.

## 📁 ESTRUCTURA

```
src/
├── app/api/
│   ├── auth/
│   │   ├── login/route.ts       # POST /api/auth/login
│   │   └── register/route.ts    # POST /api/auth/register
│   ├── products/
│   │   ├── route.ts             # GET, POST /api/products
│   │   └── [id]/route.ts        # GET, PUT, DELETE /api/products/:id
│   ├── orders/
│   │   └── route.ts             # GET, POST /api/orders
│   └── seed/route.ts            # POST /api/seed (solo dev)
├── lib/
│   ├── auth/
│   │   ├── jwt.ts               # Utilidades JWT
│   │   └── password.ts          # Hash de contraseñas
│   ├── db/
│   │   ├── db.ts                # Base de datos simulada
│   │   ├── database.json        # Archivo de datos
│   │   └── seed.ts              # Script de inicialización
│   └── middleware/
│       └── auth.ts              # Middleware de autenticación
```

## 🔐 AUTENTICACIÓN

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "1234"
}
```

**Respuesta:**
```json
{
  "user": {
    "id": "uuid",
    "name": "Admin Usuario",
    "email": "admin@test.com",
    "role": "ADMIN"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Registro
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@email.com",
  "password": "1234",
  "phone": "+54 9 351 123-4567",
  "businessName": "Mi Negocio",
  "userType": "WHOLESALE"
}
```

## 📦 PRODUCTOS

### Listar productos
```http
GET /api/products
GET /api/products?category=Difusores
```

### Obtener producto
```http
GET /api/products/:id
```

### Crear producto (ADMIN)
```http
POST /api/products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Difusor Premium",
  "description": "Descripción del producto",
  "retailPrice": 5000,
  "wholesalePrice": 3200,
  "category": "Difusores",
  "stock": 50,
  "images": ["/image1.jpg"]
}
```

### Actualizar producto (ADMIN)
```http
PUT /api/products/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Nuevo nombre",
  "stock": 100
}
```

### Eliminar producto (ADMIN)
```http
DELETE /api/products/:id
Authorization: Bearer {token}
```

## 🛒 PEDIDOS

### Listar pedidos
```http
GET /api/orders
Authorization: Bearer {token}
```

- Usuario normal: solo sus pedidos
- ADMIN/EMPLOYEE: todos los pedidos

### Crear pedido
```http
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "items": [
    {
      "productId": "uuid",
      "quantity": 2,
      "price": 5000
    }
  ],
  "total": 10000
}
```

**Nota:** El stock se decrementa automáticamente al crear el pedido.

## 🌱 INICIALIZAR BASE DE DATOS

### Seed (solo desarrollo)
```http
POST /api/seed
```

Esto crea:
- 4 usuarios de prueba
- 20 productos del mock
- Base de datos limpia

**Usuarios creados:**
- admin@test.com / 1234 (ADMIN)
- empleado@test.com / 1234 (EMPLOYEE)
- mayorista@test.com / 1234 (WHOLESALE)
- minorista@test.com / 1234 (RETAIL)

## 🔒 AUTORIZACIÓN POR ROLES

| Endpoint | Público | RETAIL | WHOLESALE | EMPLOYEE | ADMIN |
|----------|---------|--------|-----------|----------|-------|
| GET /products | ✅ | ✅ | ✅ | ✅ | ✅ |
| POST /products | ❌ | ❌ | ❌ | ❌ | ✅ |
| PUT /products | ❌ | ❌ | ❌ | ❌ | ✅ |
| DELETE /products | ❌ | ❌ | ❌ | ❌ | ✅ |
| GET /orders | ❌ | ✅ (propios) | ✅ (propios) | ✅ (todos) | ✅ (todos) |
| POST /orders | ❌ | ✅ | ✅ | ✅ | ✅ |

## 🧪 TESTING CON POSTMAN/THUNDER CLIENT

### 1. Inicializar base de datos
```
POST http://localhost:3000/api/seed
```

### 2. Login
```
POST http://localhost:3000/api/auth/login
Body: { "email": "admin@test.com", "password": "1234" }
```

Copia el `token` de la respuesta.

### 3. Crear producto
```
POST http://localhost:3000/api/products
Headers: Authorization: Bearer {token}
Body: { "name": "Test", "retailPrice": 5000, ... }
```

### 4. Listar productos
```
GET http://localhost:3000/api/products
```

### 5. Crear pedido
```
POST http://localhost:3000/api/orders
Headers: Authorization: Bearer {token}
Body: { "items": [...], "total": 10000 }
```

## 💾 BASE DE DATOS

Actualmente usa archivos JSON (`src/lib/db/database.json`).

**Ventajas:**
- ✅ No requiere instalación de DB
- ✅ Fácil de debuggear
- ✅ Perfecto para desarrollo
- ✅ Datos persistentes entre reinicios

**Migración futura a PostgreSQL/MongoDB:**
Solo necesitas cambiar `src/lib/db/db.ts` manteniendo la misma interfaz.

## 🔐 SEGURIDAD

- ✅ Contraseñas hasheadas con bcrypt
- ✅ JWT con expiración de 7 días
- ✅ Middleware de autenticación
- ✅ Middleware de autorización por roles
- ✅ Validación de inputs
- ✅ Validación de stock antes de pedidos

## 🚀 PRÓXIMOS PASOS

1. **Integrar con el frontend**
   - Reemplazar localStorage por llamadas a API
   - Guardar token en localStorage
   - Agregar interceptor para token

2. **Agregar features**
   - Upload de imágenes (Cloudinary)
   - Emails (Nodemailer)
   - Estados de pedido
   - Filtros avanzados

3. **Migrar a DB real**
   - PostgreSQL + Prisma
   - MongoDB + Mongoose

4. **Deploy**
   - Vercel (frontend + API)
   - Variables de entorno
   - HTTPS

## 📝 NOTAS

- El endpoint `/api/seed` solo funciona en desarrollo
- Los tokens expiran en 7 días
- El JWT_SECRET debe cambiarse en producción
- La base de datos JSON es thread-safe para desarrollo

---

**Backend listo para usar! 🎉**
