describe("Testes de usuários via API", () => {
  it("Verificar endpoint de listagem de usuários", () => {
    cy.request({
      method: "GET",
      url: "/usuarios",
      body: {
        quantidade: 1,
        usuarios: [
          {
            nome: "Fulano da Silva",
            email: "beltrano@qa.com.br",
            password: "teste",
            administrador: "true",
            _id: "0uxuPY0cbmQhpEz1",
          },
        ],
      },
      failsOnStatusCode: false, // Impede que o teste falhe automaticamente em caso de status code de erro
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("usuarios");

        const usuarios = response.body.usuarios;
        expect(usuarios).to.be.an("array").that.is.not.empty;
        const usuario = usuarios[0];
        expect(usuario).to.have.property("nome", "Fulano da Silva");
        expect(usuario).to.have.property("email", "fulano@qa.com");
    });
  });

});
