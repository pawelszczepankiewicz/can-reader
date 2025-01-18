import { getDownloadURL, ref } from 'firebase/storage';
import { defineEventHandler } from 'h3';
import { initializeFirebaseStorage } from '~/server/firebase';

export default defineEventHandler(async (event) => {
  const { file } = event.context.params; // Get the file name from the URL parameter
  const storage = initializeFirebaseStorage(); // Initialize Firebase Storage

  const fileRef = ref(storage, `dbc/${file}`); // Reference the specific file in Firebase Storage

  try {
    // Fetch the download URL for the file
    const url = await getDownloadURL(fileRef);
    return { url }; // Return the file URL (or you can stream the file if needed)
  } catch (error) {
    return { error: `Failed to read file ${file}`, details: error.message };
  }
});
