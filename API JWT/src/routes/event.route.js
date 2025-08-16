import express from 'express';
import eventControllers from '../controllers/event.controller.js';
import { verificarToken } from '../helpers/autenticacion.js';

const router = express.Router();

// Define las rutas para el recurso, aplicando el middleware de verificación de token a las rutas protegidas.

router.post('/:calendarId', verificarToken, eventControllers.create)

router.get('/:calendarId', verificarToken, eventControllers.getAll)

router.patch('/:eventId', verificarToken, eventControllers.update)

router.delete('/:eventId', verificarToken, eventControllers.delete)

export default router;

