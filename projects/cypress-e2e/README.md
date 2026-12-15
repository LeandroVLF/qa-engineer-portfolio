# Cypress E2E — projeto demonstrativo

Este diretório será usado para demonstrar automação de interface com Cypress.

## Objetivos
- Organizar cenários por funcionalidade.
- Demonstrar seletores resilientes (`data-testid` / `data-cy`).
- Validar fluxos positivos e negativos.
- Documentar pré-condições, dados e resultados esperados.

## Exemplo de cenário

```gherkin
Funcionalidade: Autenticação

  Cenário: Login com credenciais válidas
    Dado que o usuário está na tela de login
    Quando informa credenciais válidas
    E confirma o acesso
    Então deve visualizar a área autenticada
```

## Próximas entregas
- `cypress.config.js`
- Fixtures de dados não sensíveis
- Custom commands
- Page Objects ou abstrações leves, quando justificadas
- Evidências de execução
- Pipeline CI
