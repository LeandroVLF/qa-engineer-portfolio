# Cypress E2E — WebDojo

Projeto de automação de testes E2E do fluxo de autenticação do WebDojo, usando **Cypress 14.1.0**.

Os cenários foram organizados a partir dos exercícios que você já havia desenvolvido: login com sucesso, formato de e-mail inválido, senha incorreta e o comando customizado `cy.submeterLogin()`.

## Estrutura

```text
cypress-e2e/
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── .env.example
├── .gitignore
├── cypress.config.js
└── package.json
```

## Pré-requisitos

- Node.js e npm.
- Repositório [WebDojo](https://github.com/LeandroVLF/webdojo) clonado localmente.
- Aplicação WebDojo disponível em `http://localhost:3000`.
- Conta de demonstração válida para executar o cenário positivo.

## Preparar a aplicação

Em um terminal, dentro do repositório WebDojo:

```bash
cd web
yarn install
yarn dev
```

O script `dev` do WebDojo serve a aplicação compilada em `http://localhost:3000`. Mantenha esse terminal aberto.

## Instalar e executar os testes

Em outro terminal, dentro desta pasta (`projects/cypress-e2e`):

```bash
npm install
```

Configure as credenciais da conta de demonstração sem gravá-las no código ou no Git.

No Git Bash:

```bash
export CYPRESS_userEmail="seu-email-de-teste"
export CYPRESS_userPassword="sua-senha-de-teste"
npm run cy:open
```

Para executar em modo headless:

```bash
npm run cy:run
```

Executar somente o spec de login:

```bash
npm run cy:run:login
```

> No Windows PowerShell, configure as variáveis com `$env:CYPRESS_userEmail="..."` e `$env:CYPRESS_userPassword="..."`.

## Cenários cobertos

| Cenário | Resultado esperado |
|---|---|
| Login com credenciais válidas | Exibe o usuário Fernando Papito e a mensagem “Olá QA” |
| E-mail em formato inválido | Exibe “Hmm... esse email parece estar errado” |
| Senha incorreta | Exibe “Acesso negado! Tente novamente.” |

## Comando customizado

O comando `cy.submeterLogin(email, senha)` está em `cypress/support/commands.js`. Ele abre a página, preenche `#email` e `#password` e clica no botão **Entrar**.

O arquivo `cypress/support/e2e.js` importa `./commands`. Essa organização também evita o erro anterior de importar o arquivo de comandos a partir da pasta errada.

## Observações

- Os seletores e textos de validação refletem os exemplos trabalhados anteriormente para o WebDojo. Se a interface atual tiver mudado, atualize as asserções.
- A execução dos testes depende da aplicação estar rodando localmente e de uma conta de demonstração ativa.
- As credenciais são recebidas por variáveis de ambiente e não ficam publicadas no repositório.
- Este repositório contém o projeto de testes; a aplicação continua no repositório WebDojo original.
