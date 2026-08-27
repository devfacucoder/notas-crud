import app from './app.js';
import { PORT } from './config/env.js';
import { connectDB, crearTablaNotas } from './data/db.js';

connectDB()
  .then(() => crearTablaNotas())
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar a la base de datos:', err.message);
    process.exit(1);
  });
