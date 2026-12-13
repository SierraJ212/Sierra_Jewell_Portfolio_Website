
describe("Sign Up", () => {
  it("Successfully registers a new user", () => {
    const email = `cypresstest${Date.now()}@example.com`;

    // Open the Sign Up page
    cy.visit("/signup");

    // Fill out the registration form
    cy.get("#firstname").type("Cypress");
    cy.get("#lastname").type("Test");
    cy.get("#email").type(email);
    cy.get("#password").type("CypressTest123", { log: false });

    // Monitor the registration request
    cy.intercept("POST", "**/api/users").as("signup");

    // Submit the form
    cy.get('button[type="submit"]').click();

    // Verify successful registration
    cy.wait("@signup")
      .its("response.statusCode")
      .should("eq", 201);

    // Verify redirection to Sign In
    cy.location("pathname").should("eq", "/signin");

    // Verify the Sign In page is displayed
    cy.contains("h1", "Sign In").should("be.visible");
  });
});
