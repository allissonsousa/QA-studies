describe("Exclusão de usuário via API", () => {
  (it("Deve excluir um usuário do banco pela API"),
    () => {
    cy.request({
      method: "DELETE",
      url: "/usuarios",
      body: { "id": "0uxuPY0cbmQhpEz1" },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("message", "Registro excluído com sucesso");
    });
    });
});
