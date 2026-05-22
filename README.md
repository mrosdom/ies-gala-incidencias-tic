# Sistema de Gestión de Incidencias TIC - IES Antonio Gala

Este proyecto es una solución full-stack para la gestión de incidencias TIC (Equipos, Aulas, Red) del IES Antonio Gala. Incluye un backend en Java Spring Boot con MongoDB y Redis, y un frontend en React con una interfaz moderna y premium.

## 🚀 Tecnologías

*   **Backend:** Java 17, Spring Boot 3.2.5, Spring Security, JWT
*   **Base de Datos:** MongoDB 7.0
*   **Caché/Blacklist:** Redis 7 (para revocación de JWT)
*   **Frontend:** React 18, Vite, React Router, Axios, CSS modules
*   **Infraestructura:** Docker & Docker Compose
*   **Documentación API:** Swagger / OpenAPI 3

## 📋 Requisitos Previos

*   [Docker Desktop](https://www.docker.com/products/docker-desktop) instalado y en ejecución.
*   [Postman](https://www.postman.com/downloads/) (opcional, para pruebas de API usando la colección incluida).

## 🛠️ Instalación y Despliegue

1.  **Clonar o descargar el repositorio** y navegar al directorio principal del proyecto:
    ```bash
    cd "ruta/al/proyecto"
    ```

2.  **Iniciar los servicios con Docker Compose:**
    Este comando levantará MongoDB, Redis, el Backend (Spring Boot) y el Frontend (Nginx/React).
    ```bash
    docker-compose up --build -d
    ```

3.  **Verificar que los contenedores están corriendo:**
    ```bash
    docker-compose ps
    ```
    Deberías ver 4 contenedores en estado `Up` (o `healthy`).

## 🌐 Accesos y URLs

*   **Aplicación Frontend (Web):** [http://localhost](http://localhost)
*   **API Backend:** [http://localhost:8080/api](http://localhost:8080/api)
*   **Documentación Swagger UI:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
*   **OpenAPI JSON:** [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

## 🔐 Credenciales por defecto

El sistema inicializa automáticamente un usuario administrador en la base de datos si esta está vacía:

*   **Email:** `admin@iesgala.es`
*   **Contraseña:** `Admin123!`
*   **Rol:** `ADMIN`

## 🧪 Pruebas con Postman

En la carpeta `postman` se incluye el archivo `IES_Antonio_Gala_Incidencias_TIC.postman_collection.json`.

1.  Abre Postman.
2.  Ve a `File > Import` y selecciona el archivo JSON.
3.  La colección incluye variables automáticas. Solo necesitas ejecutar la petición de "Login" y el token se guardará para las siguientes llamadas.

## 📂 Estructura del Proyecto

*   `/backend`: Código fuente de Spring Boot, modelos, controladores, seguridad JWT.
*   `/frontend`: Código fuente de React (Vite), componentes, páginas y estilos CSS premium.
*   `/postman`: Colecciones de prueba de la API.
*   `docker-compose.yml`: Orquestación de contenedores.
*   `.gitignore`: Archivos ignorados por Git.

## 🛑 Detener la aplicación

Para detener todos los contenedores y liberar los puertos:
```bash
docker-compose down
```

Para detenerlos y además borrar los volúmenes de datos (se perderán todos los usuarios e incidencias creados):
```bash
docker-compose down -v
```
