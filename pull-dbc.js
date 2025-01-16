import axios from 'axios';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function downloadDbcFiles(targetPath) {
  try {
    // GitHub API endpoint for the specific folder
    const apiUrl =
      'https://api.github.com/repos/commaai/opendbc/contents/opendbc/dbc';

    // Make the API request
    const response = await axios.get(apiUrl, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    // Create target directory if it doesn't exist
    await fs.mkdir(targetPath, { recursive: true });

    // Process each file in the folder
    for (const item of response.data) {
      if (item.type === 'file' && item.name.endsWith('.dbc')) {
        const filePath = path.join(targetPath, item.name);

        // Download file content
        const fileResponse = await axios.get(item.download_url);
        await fs.writeFile(filePath, fileResponse.data);
        console.log(`Downloaded: ${item.name}`);
      }
    }

    console.log('Download completed successfully!');
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}

const targetDirectory = './data/dbc';

// Run the download
downloadDbcFiles(targetDirectory).catch((error) => {
  console.error('Failed to download files:', error);
  process.exit(1);
});
