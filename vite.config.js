import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawBase = env.VITE_API_BASE_URL || '';
  const useAbsoluteBase = /^https?:\/\//.test(rawBase);

  const server = {
    port: 3000,
    proxy: useAbsoluteBase
      ? undefined // Disable proxy when directly hitting absolute backend
      : {
          '/api': {
            target: 'http://localhost:8080',
            changeOrigin: true,
          },
        },
  };

  return {
    server,
    plugins: [react()],
  };
});
