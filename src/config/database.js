import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false // Desactiva logs de SQL
  }
);

// Verificar conexión
try {
  await sequelize.authenticate();
  console.log('✅ Conectado correctamente a PostgreSQL');
} catch (error) {
  console.error('❌ Error al conectar a la BD:', error.message);
}
