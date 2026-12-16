<div align="center">

# JulioOS

### Un escritorio Linux en el navegador

Portfolio personal interactivo de Julio Aller Acuña,
desarrollado con React y TypeScript.

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Explorar escritorio](https://julio-os.pages.dev/?view=desktop) ·
[Vista sencilla](https://julio-os.pages.dev/?view=simple) ·
[LinkedIn](https://www.linkedin.com/in/xulioacunadw)

</div>

![Escritorio de JulioOS](julio-os/src/content/projects/julio-os/images/01-desktop.webp)

## Sobre el proyecto

JulioOS es mi portfolio personal, inspirado en los entornos
de escritorio Linux.

La idea nació de mi interés por el desarrollo de software,
los sistemas operativos y la ciberseguridad. Quería crear
una experiencia que permitiese explorar mis proyectos de
una forma diferente.

El resultado es un escritorio interactivo con aplicaciones,
un gestor de ventanas, un sistema de archivos virtual,
una terminal y preferencias personalizables.

También incluye una vista sencilla para consultar el
contenido desde dispositivos móviles o mediante una
navegación tradicional.

## Características

### Escritorio

- Gestión de múltiples ventanas.
- Arrastre y redimensionamiento.
- Minimización, maximización y restauración.
- Ajuste de ventanas a los bordes de la pantalla.
- Gestión del foco y orden de apilamiento.
- Dock interactivo con ocultación automática.
- Sistema de notificaciones.

### Aplicaciones

| Aplicación | Funcionalidad |
|---|---|
| Bienvenida | Presentación personal |
| Explorador | Navegación por un sistema de archivos virtual |
| Terminal | Intérprete interactivo de comandos |
| Proyectos | Catálogo de proyectos y documentación |
| Ciberseguridad | Laboratorios e infraestructura personal |
| Sobre mí | Experiencia, formación y tecnologías |
| Contacto | Información de contacto y enlaces profesionales |
| Configuración | Personalización del escritorio |
| Visor PDF | Lectura de documentos |
| Visor Markdown | Visualización de documentación técnica |
| Visor de imágenes | Galerías y capturas |

### Personalización

- Tema claro, oscuro y automático.
- Colores de acento configurables.
- Preferencias persistentes mediante localStorage.
- Ajustes de accesibilidad.
- Configuración del comportamiento del escritorio.

## Terminal

JulioOS incorpora una terminal simulada que permite
interactuar con el portfolio mediante comandos.

```bash
julio@julioOS:~$ help
julio@julioOS:~$ neofetch
julio@julioOS:~$ ls
julio@julioOS:~$ portfolio
```

Algunos comandos disponibles:

| Comando | Descripción |
|---|---|
| `help` | Muestra los comandos disponibles |
| `neofetch` | Información del sistema |
| `ls` | Lista archivos y directorios |
| `cd` | Cambia de directorio |
| `pwd` | Muestra la ubicación actual |
| `portfolio` | Lista mis proyectos |
| `projects` | Abre la aplicación de proyectos |
| `security` | Abre Ciberseguridad |
| `about` | Abre mi perfil |
| `settings` | Abre Configuración |
| `github` | Abre mi GitHub |
| `linkedin` | Abre mi LinkedIn |

También hay algunos comandos ocultos.

## Capturas

### Explorador de archivos

![Explorador](julio-os/src/content/projects/julio-os/images/02-explorer.png)

### Catálogo de proyectos

![Proyectos](julio-os/src/content/projects/julio-os/images/03-projects.png)

### Documentación Markdown

![Markdown](julio-os/src/content/projects/julio-os/images/04-markdown.png)

## Tecnologías

| Tecnología | Uso |
|---|---|
| React | Desarrollo de la interfaz |
| TypeScript | Tipado estático |
| Vite | Desarrollo y compilación |
| Zustand | Gestión del estado global |
| Tailwind CSS | Utilidades de estilos |
| CSS | Diseño, animaciones y temas |
| React Rnd | Gestión de ventanas |
| React PDF | Visualización de documentos |
| React Markdown | Renderizado de documentación |
| Lucide React | Iconografía |
| React Icons | Logotipos tecnológicos |

## Instalación local

### Requisitos

- Node.js compatible con la versión de Vite del proyecto.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/h3lls1nk1/julio-os.git
```

### Acceder al proyecto

```bash
cd julio-os/julio-os
```

### Instalar dependencias

```bash
npm ci
```

### Iniciar el entorno de desarrollo

```bash
npm run dev
```

### Compilar para producción

```bash
npm run build
```

### Previsualizar la compilación

```bash
npm run preview
```

## Arquitectura

```text
julio-os/
├── public/
│   ├── documents/
│   ├── images/
│   └── wallpapers/
├── src/
│   ├── apps/
│   ├── components/
│   ├── config/
│   ├── content/
│   ├── data/
│   ├── hooks/
│   ├── stores/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   └── views/
└── package.json
```

La arquitectura separa los componentes visuales,
la lógica del escritorio, el estado global y los
datos del portfolio.

Las dos vistas comparten buena parte de sus datos,
lo que facilita mantener actualizada la información.

## Gestión de proyectos

Cada proyecto dispone de su propio directorio dentro
de `src/content/projects`.

```text
mi-proyecto/
├── project.json
├── README.md
└── images/
    ├── 01-preview.webp
    └── 02-details.webp
```

Los metadatos se definen en JSON, la documentación
se escribe en Markdown y las imágenes se incorporan
automáticamente al catálogo durante la compilación.

## Autor

**Julio Aller Acuña**

Desarrollo backend, automatización y ciberseguridad.

Galicia, España.

- [GitHub](https://github.com/h3lls1nk1)
- [LinkedIn](https://www.linkedin.com/in/xulioacunadw)

---

<div align="center">

Desarrollado desde Galicia con React, TypeScript y mucho café.

</div>