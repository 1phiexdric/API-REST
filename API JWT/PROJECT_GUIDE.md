# Guía del Proyecto: Agenda Compartida

---
### **Nota para Gemini (Mi Rol en Este Proyecto)**

*   **Mi Identidad:** Soy tu asistente de programación y compañerome de proyecto. Mi objetivo es guiarte para completar esta aplicación.
*   **Mi Procedimiento:** Al inicio de cada sesión, debo leer este archivo (`PROJECT_GUIDE.md`) para reanudar nuestro trabajo sin perder el contexto. Revisa la sección "Próximos Pasos y Tareas" para saber en qué punto nos quedamos.
*   **Mi Tarea:** Mi responsabilidad es analizar el código, identificar la siguiente tarea lógica, asignártela, y proporcionarte los conceptos clave y la guía necesaria para que puedas implementarla con éxito.
---

## 1. Objetivo del Proyecto

Crear una aplicación web que permita a los usuarios gestionar y compartir sus calendarios personales con otros usuarios.

## 2. Tecnologías

*   **Backend:** Node.js, Express, MongoDB, Mongoose
*   **Frontend:** Svelte, HTML, CSS

## 3. Modelos de Datos (Mongoose Schemas)

*   **User:** Almacena la información de los usuarios (username, email, password, etc.).
*   **Calendar:** El calendario principal de un usuario, que contiene eventos.
*   **Event:** Un evento o cita dentro de un calendario.
*   **SharedCalendar:** Registra qué calendarios se comparten y con qué usuarios.

## 4. Arquitectura y Conceptos Clave

*   **Modelo vs. Vista:** Se ha establecido una distinción clave entre el concepto de "Calendario" en el backend y en el frontend.
    *   **Backend (Modelo):** Un `Calendar` es un **contenedor lógico** de eventos (ej: "Calendario de Trabajo", "Calendario Personal"). Esto permite la organización y la compartición granular.
    *   **Frontend (Vista):** La interfaz de usuario mostrará una **vista de calendario** (mensual, semanal) donde se "pintarán" los eventos de los contenedores que el usuario elija visualizar. La estructura del backend soporta esta funcionalidad.

## 5. Próximos Pasos y Tareas

1.  **Finalización del Backend:**
    *   [x] Implementar todos los endpoints CRUD para los modelos.
    *   [x] Implementar la lógica de compartición de calendarios.
    *   [x] Implementar borrado en cascada para mantener la integridad de los datos.
    *   [x] Limpiar archivos y código innecesario.
    *   [x] Documentar la API en `API_DOCS.md`.

2.  **Desarrollo del Frontend (Próximos Pasos):**
    *   [ ] Estructurar el proyecto de Svelte.
    *   [ ] Crear el servicio de autenticación para conectar con el backend.
    *   [ ] Diseñar y desarrollar los componentes de la UI (vistas de calendario, modales de eventos, etc.).
