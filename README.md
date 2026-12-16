# JulioOS

![Julio Aller Acuña · Desarrollo backend y ciberseguridad](julio-os/public/images/seo/og-image.png)

Soy Julio Aller Acuña, desarrollador de Galicia. Construí JulioOS para que puedas explorar mis proyectos como si estuvieras en mi escritorio. La interfaz se inspira en Linux y las ilustraciones en la costa gallega.

## Tres formas de empezar

- Abre la **Terminal** y escribe `portfolio` para listar los proyectos. Con `projects` puedes abrir el catálogo gráfico.
- En **Ciberseguridad** puedes ver cómo organicé mi laboratorio doméstico y qué revisé al reforzar la seguridad de Docker.
- Elige **Vista sencilla** para recorrer los proyectos, la experiencia y los datos de contacto en una sola página.

El escritorio permite mover y ajustar ventanas a los bordes, abrir varias terminales y consultar documentos PDF, Markdown e imágenes. Desde Configuración puedes cambiar el fondo, el tema y las preferencias de accesibilidad.

## Desarrollo local

Con Node.js 24 y npm, ejecuta desde la carpeta donde quieras clonar el repositorio.

```bash
git clone https://github.com/h3lls1nk1/julio-os.git
cd julio-os/julio-os
npm ci
npm run dev
```

La primera carpeta es el repositorio y la segunda contiene la aplicación. Abre la dirección que indique Vite.

## Organización

La interfaz usa React, TypeScript y Tailwind CSS. Zustand gestiona el estado de las ventanas y react-rnd permite moverlas y redimensionarlas.

| Ruta | Contenido |
| --- | --- |
| [Aplicaciones](julio-os/src/apps) | Terminal, explorador, visores y configuración |
| [Proyectos](julio-os/src/content/projects) | Fichas y galerías |
| [Ciberseguridad](julio-os/src/content/security) | Documentación y capturas |
| [Datos](julio-os/src/data) | Perfil, experiencia y formación |

## Comprobaciones y despliegue

Desde la carpeta de la aplicación, ejecuta `npm run lint`, `npm run build` y `npm run preview` para revisar la versión de producción.

En Cloudflare Pages, usa la raíz `julio-os`, el comando `npm run build && node scripts/seo.mjs` y la salida `dist`. El script genera la URL canónica, las referencias a la tarjeta social, robots.txt y sitemap.xml. Para usar un dominio propio, define la variable de entorno de compilación `VITE_SITE_URL` con la URL HTTPS pública y vuelve a desplegar.

[GitHub](https://github.com/h3lls1nk1) · [LinkedIn](https://www.linkedin.com/in/xulioacunadw)
