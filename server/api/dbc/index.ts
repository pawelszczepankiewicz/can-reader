import { promises as fs } from 'fs';
import path from 'path';

export default defineEventHandler(async () => {
  const dbcDirectory = path.resolve('data/dbc');
  try {
    const files = await fs.readdir(dbcDirectory);
    return files.filter((file) => file.endsWith('.dbc')); // Return only `.dbc` files
  } catch (error) {
    return { error: 'Failed to read DBC files', details: error.message };
  }
});
