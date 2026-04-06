import Login from '../pages/login'
import Inventory from '../pages/inventory';

describe('Login', () => {

    beforeEach(() => {
        //utilização de padrao triplo AAA (Arrange, Act, Assert)
        //Arrange - Preparação do teste
        Login.visitarPagina();
        //Act - Ação do teste

    })
    it('Realizar login com sucesso', () => {

        //Act - Ação do teste
        Login.preencherCredenciaisValidas();

        //Assert - Verificação do teste
        Inventory.validarAcessoaPagina();

    })

    it('Realizar login com credenciais inválidas', () => {

        //Act - Ação do teste
        Login.preencherCredenciaisInvalidas();

        //Assert - Verificação do teste
        Login.validarErroCredenciaisInvalidas();
    })

})