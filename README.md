# SanitationOps - Frontend

Interfaz profesional e interactiva para la plataforma de gestión de operaciones de saneamiento.

## 🚀 Características Implementadas

### Componentes Core
- **LoginForm** - Autenticación con JWT
- **DashboardNav** - Barra de navegación con opciones de admin
- **Card & Alert** - Componentes de UI reutilizables
- **Button & Input** - Elementos de formulario
- **ProtectedRoute** - Rutas protegidas por autenticación

### Páginas
- **/** - Landing page profesional
- **/login** - Página de autenticación
- **/dashboard** - Dashboard principal
- **/admin/tenants** - Panel de administración de tenants

### Estado Global
- **Zustand Store** - Gestión de autenticación y usuario
- Persistencia en localStorage

### API Client
- Fetch wrapper tipado en TypeScript
- Endpoints para Auth, Tenants, Companies
- Manejo de errores y tokens

## 🛠️ Stack Tecnológico

- **Next.js 16** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Lucide React** - Icons

## 📦 Dependencias Instaladas

```bash
npm install zustand lucide-react clsx class-variance-authority
```

## 🚀 Iniciar en Desarrollo

### 1. Configurar variables de entorno

```bash
cp .env.local.example .env.local
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar desarrollo

```bash
npm run dev
```

Abre http://localhost:3000

## 🏗️ Estructura del Proyecto

```
frontend/
├── app/
│   ├── page.tsx               # Landing page
│   ├── login/page.tsx         # Login
│   ├── dashboard/page.tsx     # Dashboard
│   └── admin/tenants/page.tsx # Admin
├── components/
│   ├── auth/
│   ├── admin/
│   └── common/
├── lib/
│   ├── api.ts                 # HTTP client
│   └── types.ts               # Interfaces
└── store/
    └── auth.store.ts          # Zustand store
```

## 🚀 Build Producción

```bash
npm run build
npm run start
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
