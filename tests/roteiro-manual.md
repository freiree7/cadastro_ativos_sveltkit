# Validação da Aplicação

Registro das funcionalidades e ações do projeto.

| Caso | Procedimento | Resultado esperado | Resultado observado |
|---|---|---|---|
| 01 | `npm install` e `npm run build` | Instalação e build sem erro | OK |
| 02 | `npm run dev`; abrir `/` | 3 ativos; 2 disponíveis; 1 em uso | OK |
| 03 | Cadastrar MOU-004 / Mouse sem fio | 4 ativos; 3 disponíveis; feedback positivo | OK |
| 04 | Repetir MOU-004 | Mensagem de duplicidade; total permanece 4 | OK |
| 05 | Pesquisar mouse | Apenas a linha MOU-004 aparece | OK |
| 06 | Limpar busca; filtrar Em uso | Apenas equipamentos em uso | OK |
| 07 | Limpar filtros; alterar status MOU-004 | 2 disponíveis; 2 em uso | OK |
| 08 | GET /api/ativos no REST Client | 4 registros com status atualizado | OK |
| 09 | Excluir MOU-004 | 3 ativos; 2 disponíveis; 1 em uso | OK |
| 10 | Abrir /sobre e voltar | Navegação funciona; layout compartilhado | OK |
| 11 | Atualizar navegador | Os dados do processo continuam disponíveis | OK |
| 12 | Parar e reiniciar npm run dev | Dados iniciais restaurados (limite intencional) | OK |
| 13 | Verificar console do navegador | Ausência de erros de execução | OK |
| 14 | Testar largura pequena | Formulário e indicadores adaptam; tabela rolável | OK |
| 15 | Desabilitar JavaScript e cadastrar um código novo | POST HTML funciona; filtro não é interativo | OK |