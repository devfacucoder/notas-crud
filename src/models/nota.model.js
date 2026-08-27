export class Nota {
  constructor({ id, userId, titulo, contenido }) {
    this.id = id;
    this.userId = userId;
    this.titulo = titulo;
    this.contenido = contenido;
  }

  static esValida({ titulo, contenido }) {
    return Boolean(titulo && contenido);
  }
}
