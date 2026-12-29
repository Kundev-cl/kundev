// Copia la página de error prerenderizada (`/404`) como `404.html` en la raíz del sitio: es el archivo
// que Vercel y la mayoría de los servidores estáticos entregan, con código 404, si la dirección no existe.
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const sitio = new URL('../dist/frontend-app/browser/', import.meta.url);
copyFileSync(fileURLToPath(new URL('404/index.html', sitio)), fileURLToPath(new URL('404.html', sitio)));
console.log('404.html creado');
