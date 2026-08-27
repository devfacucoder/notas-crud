import { query } from './db.js';

export const notasRepository = {
  async findByUserId(userId) {
    const { rows } = await query(
      `SELECT id, user_id AS "userId", titulo, contenido, created_at AS "createdAt", updated_at AS "updatedAt"
       FROM notas
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId]
    );

    return rows;
  },

  async findByIdAndUserId(id, userId) {
    const { rows } = await query(
      `SELECT id, user_id AS "userId", titulo, contenido, created_at AS "createdAt", updated_at AS "updatedAt"
       FROM notas
       WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    return rows[0] || null;
  },

  async create({ userId, titulo, contenido }) {
    const { rows } = await query(
      `INSERT INTO notas (user_id, titulo, contenido)
       VALUES ($1, $2, $3)
       RETURNING id, user_id AS "userId", titulo, contenido, created_at AS "createdAt", updated_at AS "updatedAt"`,
      [userId, titulo, contenido]
    );

    return rows[0];
  },

  async update(id, userId, { titulo, contenido }) {
    const { rows } = await query(
      `UPDATE notas
       SET titulo = $1, contenido = $2
       WHERE id = $3 AND user_id = $4
       RETURNING id, user_id AS "userId", titulo, contenido, created_at AS "createdAt", updated_at AS "updatedAt"`,
      [titulo, contenido, id, userId]
    );

    return rows[0] || null;
  },

  async delete(id, userId) {
    const { rowCount } = await query(
      'DELETE FROM notas WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    return rowCount > 0;
  }
};