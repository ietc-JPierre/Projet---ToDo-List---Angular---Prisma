import { defineConfig } from 'vite';
import path from 'path';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  // ROOT doit pointer vers le dossier où se trouve ton index.html
  root: path.join(__dirname, 'angular-app', 'src'), 
  
  base: './',
   plugins: [
    angular({tsconfig: path.join(__dirname, 'angular-app', 'tsconfig.app.json')}),
  ],
  resolve: {
    preserveSymlinks: true,
  },
  server: {
    port: 5173,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
    },
  },
  build: {
    // On s'assure que le build finit au bon endroit pour Forge
    outDir: path.join(__dirname, '.vite/renderer/main_window'),
    emptyOutDir: true,
  },
});