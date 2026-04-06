import { elements as el } from "./elements";

class Inventory {
  adicionarProdutoaoCarrinho(itemName) {
    cy.get(el.addToCart(itemName)).click();
    cy.get(el.cartCount).should("be.visible");
  }
  //valida que o usuário conseguiu acessar o inventario
  validarAcessoaPagina() {
    cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
    cy.screenshot("acesso a página de inventário");
  }

  removerProdutoDoCarrinho(itemName) {
    cy.get(el.removeFromCart(itemName)).click();
  }
}

export default new Inventory();
