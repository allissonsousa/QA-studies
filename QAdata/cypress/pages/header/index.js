import { elements as el } from './elements'

class Header {
    //verifica a adição de um produto ao carrinho
    validadeQuantidadeCarrinho(expectedCount) {
        cy.get(el.cartCount).should('be.visible').and('have.text', expectedCount)
    }
    acessarCarrinho(){
        cy.get(el.cartButton).click()
    }
    
    validarQuantidadeCarrinhoVazio(){
        cy.get(el.cartCount).should('not.exist')
    }
}

export default new Header()