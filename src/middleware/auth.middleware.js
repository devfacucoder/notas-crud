import jwt from 'jsonwebtoken';
import { PUBLIC_KEY } from '../config/keys.js';

export const authenticateJWT = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    // Validamos el token usando la Clave Pública y verificando el algoritmo RS256
    const decodedPayload = jwt.verify(token, PUBLIC_KEY, {
      algorithms: ['RS256'],
    });

    // Inyectamos los datos del usuario extraídos del JWT en el objeto req
    req.user = decodedPayload;
    next();
  } catch (error) {
    console.log(error)
    return res.status(403).json({ error: 'Token inválido o expirado' });
  }
};
