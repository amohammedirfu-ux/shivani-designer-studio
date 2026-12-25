import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
const cleanInvisible = () => ({
name: 'clean-invisible',
enforce: 'pre',
transform(code, id) {
const file = id.split('?')[0];
if (file.includes('/src/') && (file.endsWith('.js') || file.endsWith('.jsx'))) {
const cleaned = code
.replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
.replace(/\u00A0/g, ' ')
.split('.map((,')
.join('.map((item,')
.split('.map(( ,')
.join('.map((item,');
if (cleaned !== code) return { code: cleaned, map: null };
}
return null;
},
});
export default defineConfig({
base: './',
plugins: [cleanInvisible(), react(), tailwindcss()],
});
