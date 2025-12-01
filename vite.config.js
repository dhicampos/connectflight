import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration to enable React fast refresh and JSX transformation.
// More options can be added as needed. See https://vitejs.dev/config/ for details.
export default defineConfig({
  plugins: [react()],
});