import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Leemos ÚNICAMENTE la clave pública
export const PUBLIC_KEY = fs.readFileSync(
  path.join(__dirname, '../../keys/public.pem'),
  'utf8'
);
