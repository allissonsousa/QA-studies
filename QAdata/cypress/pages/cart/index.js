import { elements as el} from './elements'

class Cart{
    validarEndereçoCarrinho(){
        cy.url().should('eq', el.cartAdress)
    }

    validarProdutoNoCarrinho(name){
        cy.contains(name).should('be.visible')
        cy.get(el.cartItem).should('be.visible')
    }

    removerProdutoDoCarrinho(itemName){
        cy.get(el.btnRemove(itemName)).click()
    }

    validarCarrinhoVazio(){
        cy.get(el.cartItem).should('not.exist')
    }
}

export default new Cart()