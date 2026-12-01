import test from 'node:test';
import assert from 'node:assert/strict';
import { criarRepositorio } from '../src/lib/server/ativos.js';

const novo = () => criarRepositorio([{ codigo: 'A-1', nome: 'Monitor', status: 'Disponível' }]);
test('lista os ativos sem expor as referências internas', () => {
    const repo = novo();
    const lista = repo.listar();
    lista[0].nome = 'Alterado';
    assert.equal(repo.listar()[0].nome, 'Monitor');
});
test('cadastra e normaliza código e nome', () => {
    const repo = novo();
    repo.cadastrar(' b-2 ', ' Teclado ');
    assert.deepEqual(repo.listar()[1], { codigo: 'B-2', nome: 'Teclado', status: 'Disponível' });
});
test('rejeita código duplicado sem distinguir maiúsculas', () => {
    const repo = novo();
    assert.throws(() => repo.cadastrar('a-1', 'Outro'), /Já existe/);
    assert.equal(repo.listar().length, 1);
});
test('rejeita valores vazios e tamanhos inválidos', () => {
    const repo = novo();
    assert.throws(() => repo.cadastrar(' ', 'Monitor'), /Informe/);
    assert.throws(() => repo.cadastrar('A-2', ''), /Informe/);
    assert.throws(() => repo.cadastrar('X'.repeat(25), 'Nome'), /Informe/);
});
test('alterna o status nos dois sentidos', () => {
    const repo = novo();
    repo.alternarStatus('A-1');
    assert.equal(repo.listar()[0].status, 'Em uso');
    repo.alternarStatus('A-1');
    assert.equal(repo.listar()[0].status, 'Disponível');
});
test('exclui registro e rejeita código desconhecido', () => {
    const repo = novo();
    repo.excluir('A-1');
    assert.deepEqual(repo.listar(), []);
    assert.throws(() => repo.excluir('A-1'), /não encontrado/);
    assert.throws(() => repo.alternarStatus('A-1'), /não encontrado/);
});
