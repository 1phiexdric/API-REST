import express from 'express';
import calendarControllers from '../controllers/calendar.controller.js';
import { verificarToken } from '../helpers/autenticacion.js';

const router = express.Router();

// Define las rutas para el recurso, aplicando el middleware de verificación de token a las rutas protegidas.

// Ruta para crear un nuevo recurso.
router.post('/create', verificarToken, calendarControllers.create);

// Ruta para obtener un recurso por su ID.
router.get('/:id', verificarToken,calendarControllers.getById);

router.get('/', verificarToken,calendarControllers.getAll);

// Ruta para actualizar parcialmente un recurso.
router.patch('/:id', verificarToken,calendarControllers.update);



// Ruta para eliminar un recurso (protegida).
router.delete('/:id', verificarToken, calendarControllers.delete);

export default router;

