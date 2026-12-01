const { Pool } = require('pg');

// Online (Render): one DATABASE_URL from Supabase. On your laptop: the separate DB_* values.
const config = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
  : {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    };

const pool = new Pool({ ...config, connectionTimeoutMillis: 5000 });

module.exports = pool;