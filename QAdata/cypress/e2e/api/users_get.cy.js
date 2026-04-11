/// <reference types="cypress" />

describe("Testes de login via API", () => {
  it("Realizar login com sucesso via API", () => {
    cy.request({
      method: "POST",
      url: "/login",
      body: {
        email: "fulano@qa.com",
        password: "teste",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq("Login realizado com sucesso");
    });
  });

  it("Validar erro de login com credenciais inválidas", () => {
    cy.request({
      method: "POST",
       url: "/login",
      body: {
        email: "fulano@qa.com",
        password: "SenhaInvalida",
      },
      failOnStatusCode: false, // Impede que o teste falhe automaticamente em caso de status code de erro
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq("Email e/ou senha inválidos");
    });
  });


});
