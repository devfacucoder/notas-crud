import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { errorHandler } from './middleware/error.middleware.js';

import {query} from "./data/db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(routes);

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
