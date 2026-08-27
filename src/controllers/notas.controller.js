import { notasService } from '../services/notas.service.js';

export const listarNotas = async (req, res, next) => {
  try {
    const userNotas = await notasService.obtenerNotasDe(req.user);

    return res.json({
      mensaje: `Notas cargadas con éxito para el usuario ${req.user.email}`,
      usuarioActual: req.user,
      notas: userNotas
    });
  } catch (error) {
    return next(error);
  }
};

export const crearNota = async (req, res, next) => {
  try {
    const nuevaNota = await notasService.crearNota(req.user, req.body);

    return res.status(201).json({
      mensaje: 'Nota creada con éxito',
      nota: nuevaNota
    });
  } catch (error) {
    return next(error);
  }
};

export const obtenerNota = async (req, res, next) => {
  try {
    const nota = await notasService.obtenerNota(req.user, req.params.id);

    if (!nota) {
      return res.status(404).json({ error: 'Nota no encontrada' });
    }

    return res.json({ nota });
  } catch (error) {
    return next(error);
  }
};

export const actualizarNota = async (req, res, next) => {
  try {
    const nota = await notasService.actualizarNota(req.user, req.params.id, req.body);

    return res.json({
      mensaje: 'Nota actualizada con éxito',
      nota
    });
  } catch (error) {
    return next(error);
  }
};

export const eliminarNota = async (req, res, next) => {
  try {
    await notasService.eliminarNota(req.user, req.params.id);
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
