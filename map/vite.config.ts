import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite = dev server + build tool. The React plugin adds JSX and fast refresh.
export default defineConfig({
  plugins: [react()],
});
