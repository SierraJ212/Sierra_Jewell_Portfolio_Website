
describe("Sign In", () => {
  it("Successfully signs in an existing user", () => {

    // Open the Sign In page
    cy.visit("/signin");

    // Enter user credentials
    cy.get("#email").type("hashtest@example.com");
    cy.get("#password").type("UpdatedPassword123", {
      log: false,
    });

    // Monitor the sign-in API request
    cy.intercept("POST", "**/api/users/signin").as("signin");

    // Submit the form
    cy.get('button[type="submit"]').click();

    // Verify successful authentication
    cy.wait("@signin")
      .its("response.statusCode")
      .should("eq", 200);

    // Verify redirection to the Admin Dashboard
    cy.location("pathname").should("eq", "/admin");

    // Verify token storage
    cy.window().should((win) => {
      expect(win.localStorage.getItem("token"))
        .to.be.a("string")
        .and.not.be.empty;
    });

    // Verify authenticated navigation
    cy.contains("a", "Admin Dashboard").should("be.visible");
    cy.contains("button", "Sign Out").should("be.visible");
  });
});
