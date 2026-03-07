# PrintCraft Frontend

Aplicación web para diseñar prendas personalizadas (camisetas, hoodies, bolsas y más) con Angular 18.

## 🚀 Tecnologías

- **Angular 18.2** - Framework principal
- **PrimeNG 18** - Biblioteca de componentes UI
- **Tailwind CSS 3.0** - Framework de utilidades CSS
- **PrimeIcons** - Biblioteca de iconos
- **TypeScript 5.5** - Lenguaje de programación

## 📦 Características

- ✅ Sistema de autenticación (Login, Registro, Recuperación de contraseña)
- ✅ Diseño responsive y moderno
- ✅ Componentes reutilizables con PrimeNG
- ✅ Estilos personalizados con Tailwind CSS
- ✅ Arquitectura escalable y modular

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── pages/
│   │   ├── login/           # Componente de inicio de sesión
│   │   ├── register/        # Componente de registro
│   │   └── forgot-password/ # Componente de recuperación de contraseña
│   ├── app.component.ts
│   ├── app.config.ts        # Configuración de PrimeNG y proveedores
│   └── app.routes.ts        # Configuración de rutas
├── styles.css               # Estilos globales
└── index.html
```

## 🎨 Componentes Implementados

### Login Component
- Formulario de inicio de sesión
- Login con redes sociales (Google, Facebook)
- Diseño inspirado en el prototipo de Figma
- Validación de formularios
- Panel visual animado

### Register Component
- Formulario de registro de usuarios
- Validación de contraseña
- Enlace a inicio de sesión

### Forgot Password Component
- Recuperación de contraseña
- Envío de link de recuperación

## 🎯 Rutas Disponibles

- `/login` - Página de inicio de sesión (ruta por defecto)
- `/register` - Página de registro
- `/forgot-password` - Página de recuperación de contraseña

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## 📝 Notas de Desarrollo

- El proyecto utiliza **standalone components** de Angular 18
- Los estilos se manejan con una combinación de **Tailwind CSS** y **CSS personalizado**
- **PrimeNG** está configurado con el tema **Aura**
- La aplicación soporta **SSR (Server-Side Rendering)**

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
