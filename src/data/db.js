import pg from 'pg';
import {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  DB_MAX_CONNECTIONS,
} from '../config/env.js';
import dotenv from "dotenv";
dotenv.config()
const { Pool } = pg;


const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'notas',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'aa',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
/*
const pool = new Pool({
  host: DB_HOST,
  port:Number(DB_PORT) || 5432,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  max: DB_MAX_CONNECTIONS,
});*/

export const query = (text, params) => pool.query(text, params);

export const connectDB = async () => {
  const client = await pool.connect();
  console.log('Conexión a la base de datos establecida');
  client.release();
};

export const crearTablaNotas = async () => {
  await query(`
   CREATE TABLE IF NOT EXISTS notas (
      id SERIAL PRIMARY KEY,
      user_id TEXT NOT NULL,
      titulo TEXT NOT NULL,
      contenido TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    
    )
  `);

  console.log('Tabla notas verificada');
};