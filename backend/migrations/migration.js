import mysql from "mysql2/promise";
import dotenv from 'dotenv';


dotenv.config();
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'warriors',
  multipleStatements: true
};

const sqlStatements = [
  `DROP TABLE IF EXISTS user;`,
  `DROP TABLE IF EXISTS movies;`,
  
  `CREATE TABLE user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB;`,

  `CREATE TABLE movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50) UNIQUE NOT NULL,
    year INT NOT NULL,
    director VARCHAR(50) NOT NULL,
    gender VARCHAR(30) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,

  `INSERT INTO movies (title, year, director, gender) VALUES
    ('Turbo', 2013, 'David Soren', 'Animation'),
    ('Gladiator', 2000, 'Ridley Scott', 'Action'),
    ('Titanic', 1997, 'James Cameron', 'Romance');`,

  `INSERT INTO user (username, password) VALUES
    ('Admin', '$2b$10$pRvxy7sQXQIpwAGlCOMRzO6cIpiFN6xd4RCQKoZ4eiRLqF2atnXNm');`,  
];

export async function runMigration() {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to MySql database');

    for (const sql of sqlStatements) {
      try {
        await connection.query(sql);
        console.log('Executed SQL statement successfully');
      } catch (error) {
        console.error('Error executing SQL:', error.message);
        throw error;
      }
    }

    console.log('Database migration completed successfully');
    return { success: true };
  } catch (error) {
    console.error('Migration Failed:', error);
    return { success: false, error };
  } finally {
    if (connection) {
      await connection.end();
      console.log('Database connection closed');
    }
  }
}

