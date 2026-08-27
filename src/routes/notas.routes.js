import { Router } from 'express';
import { authenticateJWT } from '../middleware/auth.middleware.js';
import {
	listarNotas,
	crearNota,
	obtenerNota,
	actualizarNota,
	eliminarNota
} from '../controllers/notas.controller.js';

const router = Router();

router.get('/', authenticateJWT, listarNotas);
router.post('/', authenticateJWT, crearNota);
router.get('/:id', authenticateJWT, obtenerNota);
router.put('/:id', authenticateJWT, actualizarNota);
router.delete('/:id', authenticateJWT, eliminarNota);

export default router;
