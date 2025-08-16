import express from 'express';
import userControllers from '../controllers/user.controller.js';
import { verificarToken } from '../helpers/autenticacion.js';

const router = express.Router();

// Define las rutas para el recurso, aplicando el middleware de verificación de token a las rutas protegidas.

// Ruta para crear un nuevo recurso.
router.post('/register', userControllers.register);

router.post('/login', userControllers.login)
// // Ruta para obtener un recurso por su ID.
router.get('/profile', verificarToken, userControllers.getProfile);

export default router;

