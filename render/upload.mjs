// Envia um arquivo ao Vercel Blob com o token de cliente emitido pelo painel (vale só para esse caminho e por poucos minutos).
import { readFile } from 'node:fs/promises';
import { put } from '@vercel/blob/client';

const [file, pathname, token, contentType] = process.argv.slice(2);
const r = await put(pathname, await readFile(file), { access: 'public', token, contentType, multipart: true });
console.log(r.url);
