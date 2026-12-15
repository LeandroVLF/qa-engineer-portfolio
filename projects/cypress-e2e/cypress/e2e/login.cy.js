describe("Login - WebDojo", () => {
  const emailValido = Cypress.env("userEmail");
  const senhaValida = Cypress.env("userPassword");

  it("deve autenticar com credenciais válidas", () => {
    expect(emailValido, "configure CYPRESS_userEmail").to.be.a("string").and.not.be.empty;
    expect(senhaValida, "configure CYPRESS_userPassword").to.be.a("string").and.not.be.empty;

    cy.submeterLogin(emailValido, senhaValida);

    cy.get('[data-cy="user-name"]')
      .should("be.visible")
      .and("contain", "Fernando Papito");

    cy.get('[data-cy="welcome-message"]')
      .should("be.visible")
      .and("contain", "Olá QA");
  });

  it("deve informar quando o formato do e-mail é inválido", () => {
    cy.visit("/");
    cy.get("#email").type("email-invalido");
    cy.get("#password").type("senhaqualquer", { log: false });
    cy.contains("button", "Entrar").click();

    cy.contains("Hmm... esse email parece estar errado").should("be.visible");
  });

  it("deve negar o acesso quando a senha está incorreta", () => {
    expect(emailValido, "configure CYPRESS_userEmail").to.be.a("string").and.not.be.empty;

    cy.submeterLogin(emailValido, "senha-incorreta");

    cy.contains("Acesso negado! Tente novamente.").should("be.visible");
  });
});
