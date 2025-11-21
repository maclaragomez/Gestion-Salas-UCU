# Sistema de Gestión de Salas de Estudio UCU

![Status](https://img.shields.io/badge/Estado-Desarrollo-blue)
![Backend](https://img.shields.io/badge/Python-Flask-yellow)
![Database](https://img.shields.io/badge/MySQL-8.0-orange)
![Frontend](https://img.shields.io/badge/React-TypeScript-blue)

Sistema integral para la gestión, reserva y administración de salas de estudio para la Universidad Católica del Uruguay. Este proyecto implementa reglas de negocio complejas, validaciones de capacidad, control de asistencia y reportes de Business Intelligence, cumpliendo con los requisitos académicos estrictos de no utilizar ORMs.

## 📋 Tabla de Contenidos
1. [Arquitectura del Sistema](#arquitectura-del-sistema)
2. [Requisitos Previos](#requisitos-previos)
3. [Instalación y Ejecución](#instalación-y-ejecución)
4. [Reglas de Negocio](#reglas-de-negocio)
5. [API Reference](#api-reference)
6. [Guía de Transferencia para IA (Context Handoff)](#guía-de-transferencia-para-ia)

---

## 🏗 Arquitectura del Sistema

El proyecto sigue una arquitectura cliente-servidor desacoplada:

*   **Frontend (React + TypeScript):** Interfaz de usuario moderna y responsiva. Maneja la lógica de presentación y comunica con el backend vía REST API.
*   **Backend (Python Flask):** API RESTful pura. No utiliza ORM (Object-Relational Mapping), sino que ejecuta consultas SQL crudas (`mysql.connector`) para máximo control y optimización, cumpliendo con los requisitos académicos.
*   **Base de Datos (MySQL):** Modelo relacional normalizado con triggers y constraints para integridad referencial.

---

## 🛠 Requisitos Previos

*   **Python:** 3.8 o superior.
*   **MySQL Server:** Versión 8.0 o superior.
*   **Node.js:** Versión 16+ (para ejecutar el frontend).
*   **Gestor de paquetes:** `pip` (Python) y `npm` (Node).

---

## 🚀 Instalación y Ejecución

### 1. Configuración de Base de Datos
1.  Inicia tu servidor MySQL.
2.  Crea una base de datos llamada `ucu_reservas`.
3.  Ejecuta el script de esquema provisto para crear tablas e insertar datos semilla:
    ```bash
    mysql -u root -p ucu_reservas < backend/schema.sql
    ```

### 2. Configuración del Backend (Python)
1.  Navega al directorio del backend:
    ```bash
    cd backend
    ```
2.  Instala las dependencias necesarias:
    ```bash
    pip install flask mysql-connector-python python-dotenv flask-cors
    ```
    *(Nota: Si prefieres usar un entorno virtual `venv`, actívalo antes de este paso).*
3.  Crea un archivo `.env` en la carpeta `backend/` con tus credenciales:
    ```env
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=tu_contraseña_mysql
    DB_NAME=ucu_reservas
    ```
4.  Inicia el servidor:
    ```bash
    python app.py
    ```
    ✅ El servidor estará escuchando en `http://localhost:5000`.

### 3. Configuración del Frontend (React)
1.  En una nueva terminal, ve a la raíz del proyecto.
2.  Instala las dependencias de Node:
    ```bash
    npm install
    ```
3.  Inicia la aplicación:
    ```bash
    npm start
    ```
    ✅ La aplicación se abrirá en tu navegador (usualmente `http://localhost:3000` o similar).

---

## ⚖️ Reglas de Negocio Implementadas

El sistema valida estrictamente las siguientes reglas en el Backend:

1.  **Límite Diario:** Un usuario (no exento) puede reservar máximo **2 horas** por día.
2.  **Límite Semanal:** Un usuario puede tener máximo **3 reservas activas** simultáneas en la semana.
3.  **Exclusividad de Salas:**
    *   Salas `docente`: Solo accesibles por usuarios con rol `docente`.
    *   Salas `posgrado`: Solo accesibles por `docente` o estudiantes de `posgrado`.
    *   *Excepción:* Docentes y posgrados no tienen límites de tiempo en sus salas exclusivas.
4.  **Sanciones:**
    *   Se generan automáticamente (simulado vía botón admin) si un usuario no asiste.
    *   Duración: 2 meses.
    *   Efecto: Bloqueo total de creación de nuevas reservas.

---

## 📡 API Reference (Resumen)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/login` | Autenticación simple por email. |
| `GET` | `/api/reservas` | Obtiene reservas (filtro opcional `?ci=`). |
| `POST` | `/api/reservas` | Crea una nueva reserva (valida reglas). |
| `GET` | `/api/salas` | Lista todas las salas y sus tipos. |
| `GET` | `/api/sanciones` | Lista usuarios sancionados. |
| `POST` | `/api/sanciones` | Aplica/Levanta sanción a un usuario. |
| `GET` | `/api/reportes/*` | Endpoints para gráficos de BI. |

---

## 🤖 Guía de Transferencia para IA (Context Handoff)

Esta sección está diseñada para facilitar la carga de este proyecto en otro agente de Inteligencia Artificial para continuar el desarrollo o refactorización.

### Estructura Crítica de Archivos

Al importar el proyecto, asegúrese de leer los siguientes archivos en orden de prioridad para entender la lógica:

1.  **`backend/schema.sql`**: **[CRÍTICO]** Contiene la verdad absoluta del modelo de datos. Define tablas (`reservas`, `salas`, `participantes`), relaciones FK y tipos de datos ENUM.
2.  **`backend/app.py`**: **[CRÍTICO]** Contiene toda la lógica de negocio y validaciones en Python puro. Aquí residen las reglas de "2 horas max" y "permisos de sala".
3.  **`types.ts`**: Define las interfaces TypeScript que aseguran el tipado entre el frontend y la respuesta esperada de la API.
4.  **`services/api.ts`**: Capa de abstracción del frontend para comunicar con Flask.
5.  **`backend/database.py`**: Módulo wrapper para la conexión MySQL.

### Contexto de Desarrollo

*   **Estado Actual:** El frontend está completamente integrado con el backend. Los mocks han sido eliminados.
*   **Restricción Importante:** NO se debe introducir un ORM (SQLAlchemy, Django ORM, etc.) en el backend. Todas las consultas deben seguir siendo SQL nativo usando `mysql.connector` para cumplir con los requisitos académicos del usuario.
*   **Seguridad:** Las credenciales de base de datos se manejan vía variables de entorno. No harcodear contraseñas en `database.py`.

### Prompt sugerido para "re-hidratar" el contexto:

> "Tengo un proyecto full-stack de gestión de reservas. El backend es Flask con MySQL nativo (sin ORM) y el frontend es React. He cargado el esquema SQL (`schema.sql`) y la lógica principal (`app.py`). Por favor analiza las restricciones de negocio en `app.py` antes de proponer cambios en la lógica de reservas."
