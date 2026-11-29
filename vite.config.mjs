
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'smart-property-finder-136x.onrender.com'
    ]
  }
});
