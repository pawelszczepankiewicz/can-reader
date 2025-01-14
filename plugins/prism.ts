import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css'; // Use your preferred theme

// Optionally load additional languages or plugins
// Example: import 'prismjs/components/prism-python';
export default defineNuxtPlugin(() => {
  return {
    provide: {
      prism: Prism,
    },
  };
});
