import { defineConfig } from 'vite';

// Two pages: the pitch (index.html, three looks by path) and the contest microsite demo it shows (dreamers.html).
export default defineConfig({
  build: { rollupOptions: { input: { main: 'index.html', dreamers: 'dreamers.html' } } },
});
