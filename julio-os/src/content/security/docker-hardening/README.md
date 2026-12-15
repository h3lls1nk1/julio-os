# Bastionado de Docker y Ubuntu Server

## Objetivo

Evaluar y mejorar la seguridad de un entorno de contenedores
Docker desplegado sobre Ubuntu Server 24.04.

El proyecto forma parte de mi formación en ciberseguridad
y se centra en el análisis de configuraciones, la reducción
de la superficie de exposición y la aplicación de buenas
prácticas de seguridad.

## Entorno de laboratorio

- Ubuntu Server 24.04
- Docker Engine
- Docker Compose

## Servicios desplegados

### Aplicación web Django

- Django
- Gunicorn
- Nginx
- PostgreSQL

### Aplicación WordPress

- WordPress
- Nginx
- MariaDB

## Herramientas utilizadas

| Herramienta | Finalidad |
|---|---|
| Lynis | Auditoría del sistema operativo |
| Docker Bench Security | Evaluación de la configuración de Docker |
| Trivy | Análisis de vulnerabilidades en imágenes |
| CIS Benchmarks | Referencia para las medidas de bastionado |

## Áreas de trabajo

- Configuración segura del sistema operativo.
- Seguridad del entorno de contenedores.
- Gestión de permisos.
- Revisión de servicios expuestos.
- Evaluación de imágenes de contenedores.
- Documentación de las medidas aplicadas.