# Sistema de Gestión de Salas de Estudio UCU

Sistema integral para la reserva de salas de estudio, incluyendo reglas de negocio, sanciones automáticas y reportes de gestión.

## Requisitos Previos
- Python 3.8+
- MySQL Server 8.0+
- Node.js (para el frontend)

## Configuración del Entorno

### 1. Base de Datos
1. Cree una base de datos en MySQL llamada `ucu_reservas`.
2. Ejecute el script `backend/schema.sql` para crear las tablas y cargar datos de prueba.
   ```bash
   mysql -u root -p < backend/schema.sql
   ```

### 2. Backend (Python)
1. Navegue a la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Instale las dependencias:
   ```bash
   pip install -r requirements.txt
   ```
3. Configure la conexión a BD creando un archivo `.env` en la carpeta `backend`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_password
   DB_NAME=ucu_reservas
   ```
4. Ejecute el servidor:
   ```bash
   python app.py
   ```
   El servidor correrá en `http://localhost:5000`.

### 3. Frontend (React)
1. En la raíz del proyecto, instale dependencias y ejecute:
   ```bash
   npm install
   npm start
   ```

## Usuarios de Prueba
- **Alumno Grado**: `juan.perez@ucu.edu.uy`
- **Alumno Posgrado**: `maria.gomez@ucu.edu.uy`
- **Docente**: `ana.martinez@ucu.edu.uy`
- **Admin**: `admin@ucu.edu.uy`

## Reglas de Negocio Implementadas
1. **Límites**: Máximo 2 horas diarias y 3 reservas activas por semana (salvo docentes/posgrados en salas exclusivas).
2. **Tipos de Sala**: Validación estricta de permisos (Docente -> Sala Docente, etc.).
3. **Sanciones**: Automáticas si se detectan no-asistencias (simulado en el panel de administración).
