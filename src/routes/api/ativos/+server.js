import { json } from '@sveltejs/kit';
import { repositorio } from '$lib/server/ativos.js';

// Endpoint HTTP de leitura, para demonstrar/testar com REST Client.
export function GET() {
    return json(repositorio.listar(), { headers: { 'cache-control': 'no-store' } });
}
