import Login from "../pages/login";
import Inventory from "../pages/inventory";
import Header from "../pages/header";
import Cart from "../pages/cart";

describe("Carrinho", () => {
  beforeEach(() => {
    //arange
    Login.visitarPagina();
    Login.preencherCredenciaisValidas();
  });
  it("Adicionar produto ao carrinho com sucesso", () => {
    //Act - Ação do teste
    Inventory.adicionarProdutoaoCarrinho("Sauce Labs Backpack");
    Header.validadeQuantidadeCarrinho("1");
    Header.acessarCarrinho();

    //assert - Verificação do teste
    Cart.validarEndereçoCarrinho();
    Cart.validarProdutoNoCarrinho("Sauce Labs Backpack");
  });

  it("Remover produto do carrinho na pagina do carrinho com sucesso", () => {
    //arrange - Preparação do teste
    Inventory.adicionarProdutoaoCarrinho("Sauce Labs Backpack");
    Header.acessarCarrinho();

    //act - Ação do teste
    Cart.removerProdutoDoCarrinho("Sauce Labs Backpack");

    //assert - Verificação do teste
    Cart.validarCarrinhoVazio();
  });

  it("Remover produto do carrinho na pagina de inventário com sucesso", () => {
    //arrange - Preparação do teste
    Inventory.adicionarProdutoaoCarrinho("Sauce Labs Backpack");

    //act - Ação do teste
    Inventory.removerProdutoDoCarrinho("Sauce Labs Backpack");

    //assert - Verificação do teste
    Header.validarQuantidadeCarrinhoVazio();
  });

});
