describe('Testando variáveis de ambiente', () => {
    it('Deve acessar as variáveis de ambiente corretamente', () => {

        // Acessando as variáveis de ambiente definidas no cypress.config.js
        cy.log('Username:', Cypress.env('usernameteste'));
        cy.log('Password:', Cypress.env('passwordteste'));
    });
});