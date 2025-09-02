describe("Tela de login", () => {
    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/index.html")
    })

    it("Login com sucesso", () => {
        cy.get("#username").type("admin")
        cy.get("#password").type("admin123")

        cy.get("#submit").click()
        cy.get("#message").should("contain", "Logado!")
    })

})