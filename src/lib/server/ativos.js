// Repositório em memória, exclusivo do servidor. Não é um banco de dados.
export function criarRepositorio(iniciais = []) {
    let ativos = iniciais.map(ativo => ({ ...ativo }));

    function listar() {
        return ativos.map(ativo => ({ ...ativo }));
    }

    function cadastrar(codigo, nome) {
        codigo = String(codigo ?? '').trim().toUpperCase();
        nome = String(nome ?? '').trim();
        if (!codigo || !nome || codigo.length > 24 || nome.length > 80) {
            throw new Error('Informe um código de até 24 caracteres e um nome de até 80.');
        }
        if (ativos.some(ativo => ativo.codigo === codigo)) {
            throw new Error('Já existe um ativo com esse código.');
        }
        ativos = [...ativos, { codigo, nome, status: 'Disponível' }];
    }

    function alternarStatus(codigo) {
        const ativo = ativos.find(item => item.codigo === codigo);
        if (!ativo) throw new Error('Ativo não encontrado.');
        ativo.status = ativo.status === 'Disponível' ? 'Em uso' : 'Disponível';
    }

    function excluir(codigo) {
        if (!ativos.some(ativo => ativo.codigo === codigo)) {
            throw new Error('Ativo não encontrado.');
        }
        ativos = ativos.filter(ativo => ativo.codigo !== codigo);
    }

    return { listar, cadastrar, alternarStatus, excluir };
}

// Dados fictícios para uma demonstração reproduzível.
export const repositorio = criarRepositorio([
    { codigo: 'NTB-001', nome: 'Notebook de laboratório', status: 'Disponível' },
    { codigo: 'MON-002', nome: 'Monitor 24 polegadas', status: 'Em uso' },
    { codigo: 'TEC-003', nome: 'Teclado USB', status: 'Disponível' }
]);
