import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
const autoCleanPlugin = () => ({
name: 'auto-clean-plugin',
enforce: 'pre',
transform(code, id) {
if (!id.includes('/src/')) return null;
if (!/.(js|jsx|ts|tsx)$/.test(id)) return null;
const cleaned = code
.replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
.replace(/\u00A0/g, ' ')
.split('\vert{}')
.join('|')
.split('.map((,')
.join('.map((item,')
.split('.map(( ,')
.join('.map((item,');
return { code: cleaned, map: null };
},
});
export default defineConfig({
base: './',
plugins: [autoCleanPlugin(), react(), tailwindcss()],
});
