const VEGPONT = "https://fakestoreapi.com/products";
/*const OLDAL = "https://fruhuszar.github.io/js_fakestore/"*/
const OLDAL = "https://ujlakanadam.github.io/fakestore/"

function betoltTermekek(){
  cy.intercept("GET", VEGPONT).as("getProducts");
    cy.visit(OLDAL);
    cy.get("#termekek").click();
}

describe('termékek megjelenítése kattintáskor', () => {
  it('a teszt lefutott', () => {
    betoltTermekek();
    cy.wait("@getProducts");
    cy.get(".card").should("have.length.greaterThan", 0);
  });
})

describe('hibakezelés', () => {
  it('a teszt lefutott', () => {
    betoltTermekek();
    cy.wait("@getProducts").its("response.statusCode").should("eq", 200);
  });
})

describe('kosárba gomb', () => {
  it('a teszt lefutott', () => {
    betoltTermekek();
    cy.wait("@getProducts");
    cy.get(".card").should("have.length.greaterThan", 0);
  })
})

describe('hibakezeles', () => {
  it('500-as üzenet', () => {
    cy.intercept("GET", VEGPONT, {
      statusCode: 500,
      body: { error: "Internal Server Error" },
    }).as("getProductsError");
    cy.visit(OLDAL);
    cy.get("#termekek").click();
    cy.wait("@getProductsError");
    cy.get(".error-message").should("be.visible")
    .and("contain", "Hiba történt a termék lekérése során.");
  });
  it("404 esetén is kezelve van a hiba", () =>{
  });
  it("hálózati hiba esetén (offline) fallback üzenet", () => {
  });
});
