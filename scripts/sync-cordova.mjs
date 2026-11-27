import { cp, mkdir, rm, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const www = fileURLToPath(new URL('../mobile/www/', import.meta.url));
// No borrar www si no se ha generado una compilación válida.
await access(new URL('../dist/index.html', import.meta.url));
await rm(www, { recursive: true, force: true });
await mkdir(www, { recursive: true });
await cp(dist, www, { recursive: true });
console.log('Compilación web copiada a mobile/www.');
