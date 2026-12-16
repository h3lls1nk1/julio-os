# JulioOS

JulioOS es mi portfolio interactivo, inspirado en los escritorios de Linux. 
Lo contruí para que visitar mi perfil se pareciese a explorar un ordenador: 
puedes abrir aplicaciones desde el dock, navegar por un sistema de archivos
virtual o consultar mis proyectos desde la terminal.

## Qué puedes probar

- Entra en el explorador de archivos para abrir documentos markdown, imágenes 
y mi CV desde su propio visor. 
- Abre la terminal y ejecuta `help`, `neofetch` o `portfolio`.
- En configuración, cambia el tema o el color de acento y recarga para comprobar 
que se conserva tu elección.
- Usa "Vista sencilla" en la barra superior para consultar el portfolio como 
una web convencional.

## Cómo lo construí

El gestor de ventanas usa React Rnd para el arrastre y el redimensionado. Zustand guarda
el estado de las ventanas y las preferencias del escritorio. Uno de los retos fue coordinar
el ajuste de ventanas con el dock para que, al maximiza o ajustar una ventana a un lateral,
ocupe el espacio que corresponde.

Las fichas de proyectos se cargan desde archivos JSON, markdown y capturas. Así puedo añadir
contenido al catálogo sin cambiar sus componentes de React.

## Tecnologías

React · TypeScript · Vite · Zustand · React Rnd · Tailwind CSS
