/**
 * Abre o WebDojo e executa o fluxo de autenticação.
 * Mantido em cypress/support para que possa ser reutilizado
 * por todos os specs do projeto.
 */
Cypress.Commands.add("submeterLogin", (email, senha) => {
  cy.visit("/");
  cy.get("#email").should("be.visible").clear().type(email);
  cy.get("#password").should("be.visible").clear().type(senha, { log: false });
  cy.contains("button", "Entrar").should("be.enabled").click();
});
