describe('Carrinho', () => {
beforeEach(() => {
    //arange
    cy.visit('https://www.saucedemo.com')
})
    it('Adicionar produto ao carrinho com sucesso', () => {
        //Arrange - Preparação do teste

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        //Act - Ação do teste

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '1')
        cy.get('#shopping_cart_container').click()

        //Assert - Verificação do teste
        cy.url().should('eq','https://www.saucedemo.com/cart.html')
        cy.contains('Sauce Labs Backpack').should('be.visible')
    })

    it('Adicionar e remover carrinho no usuário com bug', () => {
        //Arrange - Preparação do teste, login com usuario bugado

    
        cy.get('[data-test="username"]').type('problem_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        //Act - açaõ do teste

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.screenshot('Produto adicionado ao carrinho')
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()

        //Assert - Verficação do teste

        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '0')
        cy.screenshot('Remoção de produto do carrinho')

    })

})