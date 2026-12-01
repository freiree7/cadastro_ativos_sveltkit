# Ativos.kit — Estudo técnico e prova de conceito

**UNIFEI · DEV011 — Desenvolvimento Web · Grupo 2 · Tema 2: Svelte / SvelteKit**

**Integrantes:** 

- Felipe Freire Rodrigues de Oliveira
- Luiz Eduardo de Oliveira Paiva
- Rickie Moreth Trugilho

Apresentação prevista: 03/12/2026 (primeiro grupo do dia, 25 minutos).

## Arquitetura

```mermaid
flowchart LR
    B[Navegador: componentes Svelte] -->|GET / ou POST action| K[SvelteKit: rotas e servidor]
    K -->|load e actions| R[Repositório em memória]
    R --> K
    K -->|HTML inicial ou dados e resposta| B
    C[REST Client] -->|GET /api/ativos| K
```

O Svelte é uma tecnologia de interface baseada em componentes e compilação. O SvelteKit usa Svelte e acrescenta recursos de aplicação: roteamento, renderização e funções no servidor. O Vite executa o ambiente de desenvolvimento e participa da construção do projeto. O Node.js é o ambiente de execução utilizado neste desenvolvimento local.

A primeira visita à rota `/` usa `load` do arquivo `+page.server.js` no servidor; o componente recebe os dados por `$props`. Por padrão, SvelteKit renderiza HTML inicial no servidor (SSR), depois hidrata a interface no navegador para habilitar interações. A navegação interna pode ocorrer no cliente. A busca utiliza `$state`, `bind:value` e `$derived`, sem chamadas de rede adicionais. Os formulários enviam POST para ações nomeadas; `use:enhance` permite atualizar a interface sem recarregar o documento inteiro. Ao concluir a ação com sucesso, os dados de `load` são revalidados. O endpoint `+server.js` fornece JSON por GET.