import { fail } from '@sveltejs/kit';
import { repositorio } from '$lib/server/ativos.js';

// Carrega dados no servidor antes de renderizar a página.
export function load() {
    return { ativos: repositorio.listar() };
}

// Cada ação recebe um POST de um formulário HTML.
export const actions = {
    cadastrar: async ({ request }) => {
        const campos = await request.formData();
        try {
            repositorio.cadastrar(campos.get('codigo'), campos.get('nome'));
            return { sucesso: true, mensagem: 'Ativo cadastrado com sucesso.' };
        } catch (erro) {
            return fail(400, { sucesso: false, mensagem: erro.message });
        }
    },
    alternar: async ({ request }) => {
        const campos = await request.formData();
        try {
            repositorio.alternarStatus(campos.get('codigo'));
            return { sucesso: true, mensagem: 'Status atualizado.' };
        } catch (erro) {
            return fail(404, { sucesso: false, mensagem: erro.message });
        }
    },
    excluir: async ({ request }) => {
        const campos = await request.formData();
        try {
            repositorio.excluir(campos.get('codigo'));
            return { sucesso: true, mensagem: 'Ativo excluído.' };
        } catch (erro) {
            return fail(404, { sucesso: false, mensagem: erro.message });
        }
    }
};
