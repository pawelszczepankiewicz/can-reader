import { promises as fs } from 'fs';
import path from 'path';

export default defineEventHandler(async (event) => {
  const { file } = event.context.params;
  const dbcDirectory = path.resolve('data/dbc');
  const filePath = path.join(dbcDirectory, file);

  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return { content };
  } catch (error) {
    return { error: `Failed to read file ${file}`, details: error.message };
  }
});
