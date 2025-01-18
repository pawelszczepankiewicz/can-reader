import { getStorage, ref as storageRef, listAll } from 'firebase/storage';
import { initializeFirebaseStorage } from '~/server/firebase';

export default defineEventHandler(async () => {
  const storage = initializeFirebaseStorage();
  const dbcFolderRef = storageRef(storage, 'dbc/'); // Reference to the 'dbc/' folder in Firebase Storage

  try {
    const fileList = await listAll(dbcFolderRef); // List all files in the 'dbc/' folder
    const fileNames = fileList.items.map((item) =>
      item.name.replace('dbc/', '')
    ); // Get file names without the 'dbc/' prefix

    return fileNames; // Return the list of file names (just filenames, not URLs)
  } catch (error) {
    return { error: 'Failed to list DBC files', details: error.message };
  }
});
