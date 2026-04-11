describe('Cadastro de usuário via API', () => {
    it('Deve cadastrar um novo usuário', () => {
        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: {
                "nome": "João Silva",
                "email": "joaosilva@de.com",
                "password": "senha123",
                "administrador": "false"
            },
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso')
            expect(response.body).to.have.property('_id')

            const userId = response.body._id

            //Assert 

            cy.request({
                method: 'GET',
                url: `/usuarios/${userId}`
            }).then((getResponse) => {
                expect(getResponse.status).to.eq(200)
                expect(getResponse.body).to.have.property('nome', 'João Silva')
                expect(getResponse.body).to.have.property('email')
            })
        })
    })
})