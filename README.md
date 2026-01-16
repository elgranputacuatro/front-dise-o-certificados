# 🎓 Generador de Certificados - Musa

Una aplicación web moderna para diseñar, personalizar y exportar certificados profesionales de manera rápida y sencilla.

![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Vite](https://img.shields.io/badge/Vite-5.4-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)

## 📋 Descripción

El Generador de Certificados de Musa es una aplicación web intuitiva que permite a los usuarios crear certificados personalizados mediante un proceso guiado en tres pasos. La aplicación ofrece múltiples plantillas prediseñadas, personalización completa de colores y tipografías, y exportación en múltiples formatos (PDF, PNG, JPG).

### ✨ Características Principales

- **🎨 Diseño Intuitivo**: Interfaz de usuario moderna con un flujo de trabajo por pasos
- **📐 Múltiples Plantillas**: Plantillas predefinidas con soporte para 1, 2 o 3 firmas
- **🎯 Personalización Completa**:
  - Selección de colores personalizados para elementos y fondos
  - Múltiples opciones de tipografía (Inter, Montserrat)
  - Posicionamiento flexible de elementos mediante drag & drop
  - Carga de logos personalizados con posicionamiento flexible
  - Imágenes laterales opcionales
  - Personalización de firmas con imágenes
- **📤 Exportación Múltiple**: Descarga en formatos PDF, PNG o JPG de alta calidad
- **⚡ Rendimiento Optimizado**: Construcción con Vite para una experiencia rápida
- **📱 Diseño Responsivo**: Adaptado para diferentes tamaños de pantalla
- **♿ Accesibilidad**: Cumple con estándares de accesibilidad web

## 🏗️ Arquitectura

### Stack Tecnológico

- **Framework UI**: React 18.3 con TypeScript 5.5
- **Build Tool**: Vite 5.4
- **Estilos**: Tailwind CSS 3.4 con paleta personalizada
- **Gestión de Estado**: Context API de React
- **Backend**: Supabase (autenticación y almacenamiento)
- **Exportación**: html2canvas + jsPDF
- **Interacciones**: @dnd-kit (drag & drop)
- **Iconos**: Lucide React

### Estructura del Proyecto

```
src/
├── components/          # Componentes de UI
│   ├── steps/          # Componentes de cada paso del flujo
│   │   ├── DataStep.tsx       # Paso 1: Ingreso de datos
│   │   ├── DesignStep.tsx     # Paso 2: Personalización
│   │   └── ExportStep.tsx     # Paso 3: Exportación
│   ├── CertificateCanvas.tsx  # Canvas principal del certificado
│   ├── ColorPicker.tsx        # Selector de colores
│   ├── FigmaPicker.tsx        # Selector de posición
│   ├── Sidebar.tsx            # Panel lateral de opciones
│   └── Stepper.tsx            # Indicador de progreso
├── context/            # Gestión de estado global
│   └── CertificateContext.tsx
├── types/              # Definiciones TypeScript
│   └── certificate.ts
├── utils/              # Utilidades
│   ├── colorUtils.ts          # Manipulación de colores
│   └── exportUtils.ts         # Funciones de exportación
├── data/               # Datos estáticos
│   └── templates.ts           # Plantillas predefinidas
└── main.tsx            # Punto de entrada
```

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js 18+ y npm
- Git

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd front-cert
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno** (opcional)
```bash
cp .env.example .env
# Editar .env con tus credenciales de Supabase
```

4. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Comandos Disponibles

```bash
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Genera build de producción
npm run preview      # Previsualiza el build de producción
npm run lint         # Ejecuta ESLint
npm run typecheck    # Verifica tipos de TypeScript
```

## 🎯 Flujo de Uso

### 1. Paso de Datos
- Seleccionar plantilla de certificado
- Ingresar título del certificado
- Ingresar nombre del destinatario
- Agregar descripción o texto adicional
- Seleccionar fecha

### 2. Paso de Diseño
- **Colores**: Personalizar colores principales, secundarios y de fondo
- **Tipografía**: Elegir entre fuentes disponibles
- **Logos**: Agregar y posicionar logos personalizados
- **Firmas**: Configurar firmas con imágenes y datos
- **Elementos**: Ajustar posición de título, nombre, descripción y fecha mediante drag & drop
- **Imagen Lateral**: Agregar imagen decorativa (si la plantilla lo soporta)
- **Footer**: Personalizar color y contenido del pie de página

### 3. Paso de Exportación
- Vista previa final del certificado
- Selección del formato de exportación (PDF/PNG/JPG)
- Descarga del certificado generado

## 🎨 Paleta de Colores

El proyecto utiliza una paleta de colores personalizada basada en la identidad de Musa:

```css
musa-primary: #4B00B4  /* Púrpura principal */
musa-accent:  #7C3AED  /* Púrpura claro */
musa-bg:      #F8F9FA  /* Fondo */
musa-border:  #E5E7EB  /* Bordes */
musa-text:    #111827  /* Texto */
```

## 🔧 Configuración

### TypeScript

El proyecto usa TypeScript en modo estricto con las siguientes características:
- Verificación de tipos estricta
- Detección de variables no utilizadas
- Target ES2020 con resolución de módulos moderna
- JSX con transformación React

### ESLint

Configuración personalizada que incluye:
- Reglas de React Hooks
- Reglas de TypeScript
- React Refresh para hot reloading

## 🧪 Testing

**Nota**: Actualmente no hay framework de testing configurado. Se recomienda usar Vitest para proyectos Vite.

## 📦 Build y Deployment

### Build de Producción

```bash
npm run build
```

Esto generará los archivos optimizados en la carpeta `dist/`.

### Optimizaciones Incluidas

- Code splitting automático
- Minificación de JS y CSS
- Optimización de assets
- Tree shaking
- Compresión de imágenes

## 🔐 Seguridad y Mejores Prácticas

- ✅ TypeScript strict mode habilitado
- ✅ ESLint configurado para detectar problemas
- ✅ Variables de entorno con prefijo `VITE_`
- ✅ Validación de contextos React
- ✅ Manejo de errores en operaciones asíncronas
- ✅ Uso de React.memo para optimización

## 🤝 Contribución

Al contribuir al proyecto, por favor sigue estas pautas:

1. **Estilo de Código**: Sigue las convenciones en [AGENTS.md](./AGENTS.md)
2. **Commits**: Usa conventional commits
   ```
   feat: añadir nueva plantilla
   fix: corregir exportación PDF
   refactor: simplificar lógica de estado
   ```
3. **TypeScript**: Asegúrate de que `npm run typecheck` pase
4. **Linting**: Ejecuta `npm run lint` antes de commit

## 📄 Licencia

[Especificar licencia del proyecto]

## 👥 Autores

Proyecto desarrollado por el equipo de Musa.

## 📞 Soporte

Para reportar problemas o solicitar nuevas características, por favor crea un issue en el repositorio.

---

Hecho con ❤️ por Musa
