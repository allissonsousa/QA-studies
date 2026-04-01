describe('Login', () => {

    beforeEach(()=>{
//utilização de padrao triplo AAA (Arrange, Act, Assert)
        //Arrange - Preparação do teste
        cy.visit('https://www.saucedemo.com/')

        //Act - Ação do teste
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
    })
    it('Realizar login com sucesso', () => {
        

        cy.screenshot('Login com sucesso')
        //Assert - Verificação do teste
        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')
    })

    it('Realizar login com credenciais inválidas', () => {

        //Arrange - Preparação do teste
        cy.visit('https://www.saucedemo.com/')

        //Act - Ação do teste
        cy.get('[data-test="username"]').type('invalid_user')
        cy.get('[data-test="password"]').type('invalid_password')
        cy.get('[data-test="login-button"]').click()
        cy.screenshot('Login com credenciais invalidas')

        //Assert - Verificação do teste
        cy.get('[data-test="error"]').should('contain', 'Epic sadface: Username and password do not match any user in this service')
        
        cy.url().should('eq', 'https://www.saucedemo.com/')
    })

})