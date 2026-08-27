import { Router } from 'express';
import notasRouter from './notas.routes.js';

const router = Router();

router.use('/notas', notasRouter);

export default router;
