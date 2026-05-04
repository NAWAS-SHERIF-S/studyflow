import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

// Connect to PostgreSQL (defaulting to a local DB 'study_planner' if env var not set)
const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgresql://postgres:Nawas@123@localhost:5432/study_planner', {
  dialect: 'postgres',
  logging: false, // Set to console.log to see SQL queries
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected successfully via Sequelize.');
    await sequelize.sync({ alter: true });
    console.log('PostgreSQL Models synced successfully.');
  } catch (error) {
    console.error(`Error connecting to PostgreSQL: ${error.message}`);
    process.exit(1);
  }
};

export { sequelize, connectDB };
