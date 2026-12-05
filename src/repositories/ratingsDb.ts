import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// Handle data directory for both dev and deployed environments
const dataDirectory = process.env.DB_DIR || path.resolve(__dirname, '../../data');

export const db = new DatabaseSync(path.join(dataDirectory, 'ratings.db'));

export const closeConnection = () => {
  db.close();
}
