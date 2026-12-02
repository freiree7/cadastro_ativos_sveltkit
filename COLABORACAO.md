# GitLab — colaboração real

O enunciado exige pelo menos dois commits significativos por integrante. Não crie commits vazios, não simule autores e não altere o histórico para fingir contribuição. O número e os nomes dos integrantes não foram informados; a divisão abaixo é uma proposta ajustável.

1. Rickie cria um repositório GitLab **privado** para o trabalho final (ou uma pasta no repositório da disciplina se o professor exigir), confirma a forma de entrega com o professor e compartilha com os colegas em Manage > Members (ou equivalente), com papel Developer suficiente para branches e merge requests. Confirme o acesso do professor de acordo com a disciplina.
2. Extraia os arquivos, abra a pasta e execute `npm install`, `npm test`, `npm run build`. Revise `.gitignore` e `git status` antes de adicionar. Inclua o lock gerado, fontes, documentação e slides; não inclua dependências instaladas ou credenciais.
3. Cada integrante clona o repositório e configura sua própria identidade Git (`git config user.name` e `git config user.email`); use e-mail vinculado ao GitLab.
4. Cada integrante escolhe tarefas reais, trabalha em branch própria, testa, faz commits descritivos e abre merge request. Integre as alterações ao branch principal após revisão. Exemplos de dois commits por frente (somente após trabalho efetivo):

| Frente | Primeiro trabalho | Segundo trabalho |
|---|---|---|
| Arquitetura/README | Revisar explicação do fluxo e rotas | Executar instruções em máquina limpa e corrigir README |
| Interface | Melhorar acessibilidade/feedback com testes manuais | Melhorar estados vazios ou responsividade e validar |
| Servidor/testes | Revisar validações e ampliar testes unitários | Executar e registrar testes de integração e corrigir falhas |
| Apresentação | Revisar slides com exemplos e fontes | Ensaiar, ajustar tempo e atualizar slides/roteiro |

Se houver menos integrantes, combine frentes; se houver mais, subdivida as tarefas. Cada pessoa deve entender o que fez e apresentar sua contribuição. Não faça commits só para cumprir contagem.

Exemplo de fluxo em uma branch (substituir nomes e mensagens pelo trabalho real):

```bash
git pull
git switch -c melhoria-nome
# editar arquivos e testar
git status
git add README.md
git commit -m "docs: esclarece a arquitetura da PoC"
# realizar outra mudança significativa e revisar
git add tests/roteiro-manual.md
git commit -m "test: registra a validação local da aplicação"
git push -u origin melhoria-nome
```

Abra o merge request pelo GitLab. Para verificar a autoria e as contribuições após a integração, use `git log --format="%h %an <%ae> %s"` e a interface do GitLab. Confirme que cada integrante tem pelo menos dois commits reais contabilizados conforme o critério do professor (evite squash que apague a evidência individual).
