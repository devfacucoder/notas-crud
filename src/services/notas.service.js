import { notasRepository } from '../data/notas.db.js';

export const notasService = {
  obtenerNotasDe(user) {
    return notasRepository.findByUserId(user.userId);
  },

  obtenerNota(user, id) {
    return notasRepository.findByIdAndUserId(id, user.userId);
  },

  crearNota(user, { titulo, contenido }) {
    if (!titulo || !contenido) {
      const error = new Error('Título y contenido son requeridos');
      error.status = 400;
      throw error;
    }

    return notasRepository.create({
      userId: user.userId,
      titulo,
      contenido
    });
  },

  async actualizarNota(user, id, { titulo, contenido }) {
    if (!titulo || !contenido) {
      const error = new Error('Título y contenido son requeridos');
      error.status = 400;
      throw error;
    }

    const notaActualizada = await notasRepository.update(id, user.userId, {
      titulo,
      contenido
    });

    if (!notaActualizada) {
      const error = new Error('Nota no encontrada');
      error.status = 404;
      throw error;
    }

    return notaActualizada;
  },

  async eliminarNota(user, id) {
    const eliminada = await notasRepository.delete(id, user.userId);

    if (!eliminada) {
      const error = new Error('Nota no encontrada');
      error.status = 404;
      throw error;
    }
  }
};
