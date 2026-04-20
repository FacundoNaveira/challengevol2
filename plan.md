# Plan de Arquitectura y Desarrollo - Challenge Gestión de Contactos

Con base en tus respuestas, he ajustado el plan de desarrollo. Aquí tienes la arquitectura y los pasos exactos a seguir:

## 1. Stack Tecnológico Elegido
- **Frontend**: Next.js (**Pages Router**) + React + **Tailwind CSS puro** (sin librerías de componentes extra, para un control total de los estilos).
- **Backend**: NestJS (para una arquitectura modular y escalable).
- **Base de Datos**: PostgreSQL 16 (configurado vía el Docker Compose proporcionado).
- **ORM**: Prisma.

## 2. Variables de Entorno (Basadas en tu Docker Compose)
- **Base de Datos**: `test`
- **Usuario**: `test`
- **Contraseña**: `test`
- **URL de Conexión (Prisma)**: `postgresql://test:test@localhost:5432/test?schema=public`

## 3. Modelo de Datos Definido (Prisma)
El modelo tendrá estrictamente `id`, `nombre` y `email`, utilizando un UUID:

```prisma
model Contact {
  id        String   @id @default(uuid())
  nombre    String
  email     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 4. Funcionalidades y Endpoints

### Funciones Principales
1. **Crear Contacto**: Endpoint `POST /contacts`. 
   - El backend tendrá **validación estricta del email** (usando `class-validator`).
2. **Listar Contactos**: Endpoint `GET /contacts`.
3. **Eliminar Contacto**: Endpoint `DELETE /contacts/:id`.

### Funciones Extra
1. **Editar Contacto**: Endpoint `PATCH /contacts/:id`.
2. **Buscador**: Endpoint `GET /contacts?search=query` (filtro por nombre o email).
3. **UX Prolija**: Construcción de interfaces limpias, modales y alertas usando solo Tailwind CSS.

*(Nota: El despliegue online se ha omitido por ahora según tu indicación).*

---

## 5. Fases de Desarrollo (Checklist de Ejecución)

### Fase 1: Infraestructura y Backend (NestJS + Prisma)
- [ ] Volcar la configuración exacta del `docker-compose` en tu archivo `docker-compose.yml` y levantar el contenedor (`docker-compose up -d`).
- [ ] Inicializar el proyecto NestJS (`backend`).
- [ ] Configurar Prisma e implementar el `schema.prisma`.
- [ ] Generar y ejecutar la migración inicial de la base de datos.
- [ ] Crear el módulo/controlador/servicio de Contactos.
- [ ] Implementar DTOs con validaciones estrictas (ej. `@IsEmail()`).
- [ ] Probar los endpoints (CRUD básico + Buscador).

### Fase 2: Frontend (Next.js Pages Router + Tailwind)
- [ ] Inicializar Next.js usando Pages Router (`frontend`) y configurar Tailwind CSS.
- [ ] Crear el servicio de conexión a la API del backend.
- [ ] Diseñar la vista principal (`pages/index.tsx`) con la lista de contactos y la barra de búsqueda.
- [ ] Desarrollar los modales/formularios para crear y editar contactos, incluyendo manejo de errores (ej. email inválido).
- [ ] Pulir la interfaz general (botones, estados de carga, feedback visual) usando clases de Tailwind.

---

> [!IMPORTANT]
> **Siguiente Paso:**
> El plan está listo y ajustado a tus requisitos (Pages router, solo Tailwind, id/nombre/email, sin deploy). 
> **¿Comenzamos con la Fase 1?** Solo dime que sí y prepararé el Backend y la Base de Datos.
