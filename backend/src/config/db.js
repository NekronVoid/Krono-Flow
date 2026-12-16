import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false, // secure conection to the database
    }
})

//validate conection to teh database
export const testDBConnection = async () => {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log(`[dev] Database connected successfully at ${res.rows[0].now}`);
    } catch (err) {
        console.error('[dev] Error connecting to the database:', err.message);
    }
}