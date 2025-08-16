import express from 'express';
import sharedcalendarControllers from '../controllers/sharedcalendar.controller.js';
import { verificarToken } from '../helpers/autenticacion.js';

const router = express.Router();

router.post('/share', verificarToken, sharedcalendarControllers.share)
router.get('/shared-with-me', verificarToken, sharedcalendarControllers.getSharedWithMe)
router.get('/shared-by-me', verificarToken, sharedcalendarControllers.getSharedByMe)
export default router;

