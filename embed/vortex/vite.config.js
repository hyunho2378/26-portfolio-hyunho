// 포트폴리오 케이스 안에 넣는 VORTEX 발표 웹. 원본: ganhap/presentation-v2. 그리드와 여백만 원본 PPT에 맞췄다.
// 빌드하면 client/public/embed/vortex에 들어간다. 화면은 항상 1920×1080으로 그리고 케이스 페이지가 폭에 맞춰 줄인다.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  base: '/embed/vortex/',
  publicDir: false,
  build: { outDir: '../../client/public/embed/vortex', emptyOutDir: false },
  resolve: { dedupe: ['three'] },
});
