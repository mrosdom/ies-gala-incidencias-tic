# Investigación: Uso de MongoDB y Redis en Aplicaciones Modernas

## 1. Introducción
En el desarrollo de aplicaciones web modernas, la elección de la base de datos y los sistemas de almacenamiento en caché es fundamental para garantizar el rendimiento, la escalabilidad y la seguridad. Este documento investiga las tecnologías **MongoDB** y **Redis**, detallando sus características principales y justificando su implementación conjunta en proyectos como el **Sistema de Gestión de Incidencias TIC**.

---

## 2. MongoDB: Base de Datos NoSQL Orientada a Documentos

### 2.1. ¿Qué es MongoDB?
MongoDB es un sistema de base de datos NoSQL multiplataforma y orientado a documentos. A diferencia de las bases de datos relacionales tradicionales (como MySQL o PostgreSQL) que utilizan tablas y filas, MongoDB guarda los datos en estructuras de formato BSON (similar a JSON) con esquemas dinámicos. Esto hace que la integración de los datos en ciertas aplicaciones sea más fácil y rápida.

### 2.2. Características y Ventajas Principales
*   **Flexibilidad de Esquema:** Al no requerir un esquema fijo, permite que los documentos de una misma colección tengan campos diferentes, adaptándose fácilmente a los cambios en los requerimientos del software.
*   **Escalabilidad Horizontal:** MongoDB está diseñado para ser distribuido a través de múltiples servidores, facilitando el manejo de grandes volúmenes de datos mediante *sharding* (fragmentación).
*   **Rendimiento:** Ofrece alta velocidad en operaciones de lectura y escritura gracias a su indexación avanzada y a que los datos relacionados a menudo se almacenan en un único documento, reduciendo la necesidad de hacer *joins* complejos.
*   **Alta Disponibilidad:** Soporta replicación (Replica Sets) de forma nativa, proporcionando tolerancia a fallos y redundancia de datos.

### 2.3. Justificación de Uso en el Proyecto de Incidencias TIC
En el Sistema de Gestión de Incidencias, MongoDB es la opción ideal para almacenar los registros de usuarios, aulas, equipos y las propias incidencias. 
La naturaleza de una "incidencia" puede variar y requerir campos adicionales en el futuro (por ejemplo, adjuntar imágenes, histórico de estados o comentarios). El formato BSON permite que cada incidencia se modele como un documento jerárquico completo, facilitando su recuperación directa desde el backend en Java (Spring Boot) para ser consumido por el frontend en React.

---

## 3. Redis: Almacén de Estructuras de Datos en Memoria

### 3.1. ¿Qué es Redis?
Redis (Remote Dictionary Server) es un motor de base de datos en memoria, de código abierto, basado en el almacenamiento de claves-valores. Puede usarse como base de datos, memoria caché o intermediario de mensajes (message broker). Al mantener los datos en la memoria RAM en lugar de en el disco duro, Redis proporciona tiempos de respuesta sub-milisegundo.

### 3.2. Características y Ventajas Principales
*   **Velocidad Extrema:** Dado que todos los datos residen en la memoria principal del servidor, las operaciones de lectura y escritura son increíblemente rápidas.
*   **Estructuras de Datos Ricas:** A diferencia de los almacenes clave-valor simples, Redis soporta tipos de datos complejos como listas, conjuntos (sets), hashes y conjuntos ordenados.
*   **Persistencia Opcional:** Aunque opera en memoria, permite guardar instantáneas de los datos en disco periódicamente para evitar la pérdida total de información ante caídas.
*   **Soporte para TTL (Time To Live):** Permite configurar un tiempo de expiración automático para cada clave almacenada.

### 3.3. Justificación de Uso en el Proyecto (Gestión de Seguridad y JWT)
En arquitecturas modernas aseguradas con tokens JWT (JSON Web Tokens), existe un desafío inherente: los tokens JWT son *stateless* (no guardan estado en el servidor) y, una vez emitidos, son válidos hasta su fecha de expiración. 

**¿Para qué usamos Redis aquí?**
Redis se utiliza como una **Blacklist (Lista negra)** para revocar tokens. Cuando un usuario hace un *logout*, su token aún no ha expirado criptográficamente. Para invalidarlo y prevenir su uso malintencionado, se guarda el identificador de ese token en Redis con un TTL (Time To Live) igual al tiempo restante de validez del token. 
En cada petición que recibe Spring Boot, se verifica rápidamente contra Redis si el token está en la lista negra. Dado que esta validación ocurre en *cada* petición HTTP, hacerla en una base de datos tradicional en disco añadiría demasiada latencia; aquí es donde la velocidad extrema en memoria de Redis brilla, manteniendo la aplicación segura y rápida.

---

## 4. Conclusión
La combinación de **MongoDB** y **Redis** representa una arquitectura de datos moderna y altamente eficiente. MongoDB provee la flexibilidad y persistencia necesarias para gestionar el volumen de información del negocio (las incidencias del instituto), mientras que Redis aporta el rendimiento extremo necesario para operaciones críticas y repetitivas de seguridad, como la validación y revocación de tokens JWT. Esta sinergia da como resultado un backend robusto, escalable y seguro.
