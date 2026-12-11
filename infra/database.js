import { Client } from 'pg';
import dotenv from 'dotenv';

if (process.env.NODE_ENV !== 'production' || !process.env.DATABASE_URL) {
  dotenv.config({ path: '.env.development' });
}

async function query(queryObject) {
  let client;

  try {
    client = new Client({
      connectionString: process.env.DATABASE_URL,
      ssl: getSSLValues(),
    });
    await client.connect();
    const result = await client.query(queryObject);
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    if (client) {
      await client.end();
    }
  }
}

function getSSLValues() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (
    process.env.POSTGRES_HOST === 'localhost' ||
    process.env.POSTGRES_HOST === '127.0.0.1' ||
    process.env.DATABASE_URL?.includes('localhost') ||
    process.env.DATABASE_URL?.includes('127.0.0.1')
  ) {
    return false;
  }

  return process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false;
}

const database = {
  query,
};

export default database;
