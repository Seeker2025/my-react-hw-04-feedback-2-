import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/my-react-hw-04-feedback-2-/',
  plugins: [react()],
});