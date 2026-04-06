import {elements as el} from "./elements";
//USO DO CONCEITO DE PAGE OBJECTS
class Login{

    visitarPagina() {
        cy.visit('https://www.saucedemo.com/')
    }

    preencherCredenciaisValidas() {
        cy.get(el.username).type('standard_user'),
        cy.get(el.password).type('secret_sauce'),
        cy.get(el.loginButton).click()
    }

    preencherCredenciaisInvalidas(){
        cy.get(el.username).type('usuario_invalido'),
        cy.get(el.password).type('senha_invalida'),
        cy.get(el.loginButton).click()
    }
    
    validarErroCredenciaisInvalidas(){
        cy.get(el.errorMessage).should('contain.text', 'Username and password do not match any user in this service')
        cy.url().should('eq','https://www.saucedemo.com/')
        cy.screenshot('Erro de credenciais invalidas')
    }

}

export default new Login();