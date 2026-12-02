# Ativos.kit — Estudo técnico e prova de conceito

**UNIFEI · DEV011 — Desenvolvimento Web · Grupo 2 · Tema 2: Svelte / SvelteKit**

**Integrantes:** 

- Felipe Freire Rodrigues de Oliveira
- Luiz Eduardo de Oliveira Paiva
- Rickie Moreth Trugilho

Apresentação prevista: 03/12/2026 (primeiro grupo do dia, 25 minutos).

## 1. Objetivo

Demonstrar, em uma aplicação reduzida e executável localmente, como o Svelte 5 compila componentes reativos e como o SvelteKit organiza rotas, carregamento de dados, ações de formulário e endpoints HTTP. A aplicação permite cadastrar, consultar, filtrar, alternar o status e excluir ativos fictícios. O conceito central é a integração entre interface reativa e servidor no mesmo projeto.

## 2. Instalação e execução

Pré-requisitos: Node.js 22.12.0 ou superior e npm. Não é necessário Docker, PostgreSQL, conta externa ou chave de API. Os dados são fictícios.

1. Clone o repositório da equipe no GitLab ou extraia o ZIP.
2. Abra a pasta que contém este `package.json` no VS Code.
3. Execute no terminal:

```bash
node --version
npm --version
npm install
npm run dev
```

Abra http://localhost:3000. O servidor usa porta fixa; se estiver ocupada, encerre o outro servidor (por exemplo, o React da aula) com Ctrl+C ou execute `npm run dev -- --port 3002` e utilize a porta indicada. Mantenha o terminal aberto durante a demonstração. Para encerrar, pressione Ctrl+C.

No PowerShell, se houver bloqueio de `npm.ps1`, utilize `npm.cmd install` e `npm.cmd run dev`, ou Git Bash.

Na primeira instalação, o npm gera `package-lock.json`; revise e versione esse arquivo. Nas instalações seguintes, com o lock presente, prefira `npm ci`. Não versione `node_modules`.

## 3. O que demonstrar

- Página inicial `/`: lista inicial de três ativos, indicadores, cadastro e filtros.
- Digite `MOU-004` e `Mouse sem fio`; clique em Cadastrar. O total sobe para quatro, e disponíveis para três.
- Tente cadastrar `MOU-004` novamente: o servidor rejeita o código duplicado.
- Digite `mouse` no campo de busca: somente o ativo correspondente aparece, sem nova requisição ao servidor.
- Limpe a busca; altere o status de `MOU-004`. Os indicadores mudam para dois disponíveis e dois em uso.
- Exclua `MOU-004`: o total volta a três. Limpe filtros se necessário.
- Abra `/sobre` para mostrar roteamento baseado em arquivos e layout compartilhado.
- Abra http://localhost:3000/api/ativos no navegador ou envie o GET em `tests/api.http` com a extensão REST Client. O endpoint retorna a lista atual em JSON. As escritas são feitas por form actions (POST), não por PUT/DELETE no endpoint JSON.

## 4. Organização do código

```
src/
├── app.html                     # estrutura HTML base
├── app.css                      # aparência geral e responsividade
├── lib/
│   ├── components/Indicador.svelte # componente reutilizável ($props)
│   └── server/ativos.js         # dados fictícios e regras do servidor
└── routes/
    ├── +layout.svelte           # cabeçalho e navegação compartilhados
    ├── +page.svelte             # painel e reatividade
    ├── +page.server.js          # load e actions
    ├── sobre/+page.svelte       # rota /sobre
    └── api/ativos/+server.js    # GET /api/ativos
tests/
├── api.http                     # requisições para REST Client
└── roteiro-manual.md            # validação da integração
docs/
├── ARQUITETURA.md
└── COLABORACAO.md
apresentacao/
└── Svelte-SvelteKit.pdf
```

## 5. Testes e validação

Para verificar a compilação da aplicação, execute:

```bash
npm run build
```

A validação das funcionalidades é realizada por meio dos testes manuais descritos em `tests/roteiro-manual.md`.

O endpoint HTTP pode ser testado utilizando as requisições disponíveis em `tests/api.http`.

Os testes manuais foram realizados por todos os integrantes
da equipe para verificar o funcionamento da aplicação.

## 6. Limites e decisões de escopo

- Dados armazenados apenas na memória do processo servidor; reiniciar o processo restaura os três ativos iniciais. A página pode ser atualizada sem perder dados enquanto o processo permanecer ativo.
- Sem autenticação, persistência em banco, concorrência distribuída ou publicação em produção. Não cadastrar dados reais.
- A atualização modifica o status, não todos os campos do ativo. O endpoint JSON é somente leitura; alterações ocorrem por form actions.
- O filtro reativo necessita JavaScript no navegador; os formulários têm comportamento HTML normal mesmo sem o aprimoramento JavaScript.
- Não há alegação de que Svelte seja sempre mais rápido que React ou Vue. A escolha depende da equipe, ecossistema, arquitetura e necessidade de renderização.

## 7. Quando escolher esta tecnologia?

Svelte é interessante para interfaces interativas baseadas em componentes com reatividade explícita e sintaxe próxima de HTML, CSS e JavaScript. SvelteKit é adequado quando, além dos componentes, o projeto precisa de rotas, páginas renderizadas no servidor, carregamento de dados, formulários ou endpoints integrados. Também pode ser usado para páginas pré-renderizadas onde apropriado. Em equipes que já dominam outro ecossistema ou precisam de bibliotecas específicas, avalie custo de migração, suporte e requisitos. Para um HTML estático simples, um framework pode ser desnecessário.

## 8. Referências técnicas (documentação oficial)

- Svelte — visão geral: https://svelte.dev/docs/svelte/overview
- Reatividade: https://svelte.dev/docs/svelte/$state e https://svelte.dev/docs/svelte/$derived
- Propriedades: https://svelte.dev/docs/svelte/$props
- SvelteKit — introdução: https://svelte.dev/docs/kit/introduction
- Rotas: https://svelte.dev/docs/kit/routing
- Carregamento: https://svelte.dev/docs/kit/load
- Ações: https://svelte.dev/docs/kit/form-actions
- Renderização: https://svelte.dev/docs/kit/page-options
- Vite: https://vite.dev/guide/

Consulta em 01/12/2026. O projeto usa a linha SvelteKit 2 e a sintaxe de runes do Svelte 5.

## 9. Documentação complementar

- [Arquitetura](docs/ARQUITETURA.md)
- [Colaboração](docs/COLABORACAO.md)
- [Apresentação](apresentacao/Svelte-SvelteKit.pdf)