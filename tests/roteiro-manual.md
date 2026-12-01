# Validação no notebook da equipe (a executar)

Registre data, integrante e resultado real. Nenhum item abaixo foi executado no ambiente de preparação.

| Caso | Procedimento | Resultado esperado | Resultado observado |
|---|---|---|---|
| 01 | `npm install` e `npm run build` | Instalação e build sem erro | Pendente |
| 02 | `npm run dev`; abrir `/` | 3 ativos; 2 disponíveis; 1 em uso | Pendente |
| 03 | Cadastrar MOU-004 / Mouse sem fio | 4 ativos; 3 disponíveis; feedback positivo | Pendente |
| 04 | Repetir MOU-004 | Mensagem de duplicidade; total permanece 4 | Pendente |
| 05 | Pesquisar mouse | Apenas a linha MOU-004 aparece | Pendente |
| 06 | Limpar busca; filtrar Em uso | Apenas equipamentos em uso | Pendente |
| 07 | Limpar filtros; alterar status MOU-004 | 2 disponíveis; 2 em uso | Pendente |
| 08 | GET /api/ativos no REST Client | 4 registros com status atualizado | Pendente |
| 09 | Excluir MOU-004 | 3 ativos; 2 disponíveis; 1 em uso | Pendente |
| 10 | Abrir /sobre e voltar | Navegação funciona; layout compartilhado | Pendente |
| 11 | Atualizar navegador | Os dados do processo continuam disponíveis | Pendente |
| 12 | Parar e reiniciar npm run dev | Dados iniciais restaurados (limite intencional) | Pendente |
| 13 | Verificar console do navegador | Ausência de erros de execução | Pendente |
| 14 | Testar largura pequena | Formulário e indicadores adaptam; tabela rolável | Pendente |
| 15 | Desabilitar JavaScript e cadastrar um código novo | POST HTML funciona; filtro não é interativo | Pendente |

Antes da apresentação, reinicie o servidor para restabelecer os dados iniciais.
