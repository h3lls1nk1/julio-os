# Bastionado de Docker y Ubuntu Server

Proyecto de formación en ciberseguridad en el que desplegué dos aplicaciones
con Docker Compose sobre Ubuntu Server 24.04. El objetivo era revisar la 
configuración del anfitrión y de Docker, reducir la exposición de los servicios
y evaluar las vulnerabilidades presentes en las imágenes.

## Entorno del laboratorio

- **Django** con Gunicorn, Nginx y PostgreSQL.
- **Wordpress** con Nginx y MariaDB.

## Qué hice

Revisé los permisos y los servicios expuestos y utilicé las recomendaciones 
de CIS Benchmarks como referencia para aplicar y documentar medidas de bastionado.

Usé Lynis para auditar el sistema operativo, Docker Bench Security para 
comprobar la configuración de Docker y Trivy para analizar los paquetes de
las imágenes.

## Qué aprendí

Cada herramienta responde a una pregunta distinta. Una comprobación de configuración
de Docker puede pasar mientras Trivy sigue detectando paquetes vulnerables en una 
imagen. Revisar ambas capas me permitió distinguir qué hallazgos correspondían al 
anfitrión, al motor de contenedores o a las imágenes.

El informe completo y las evidencias están en Ciberseguridad -> Laboratorios.