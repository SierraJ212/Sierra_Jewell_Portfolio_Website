
describe("Sign Out", () => {
  it("Successfully signs out an authenticated user", () => {

    // Sign in
    cy.visit("/signin");

    cy.get("#email").type("hashtest@example.com");
    cy.get("#password").type("UpdatedPassword123", {
      log: false,
    });

    cy.get('button[type="submit"]').click();

    // Verify successful sign-in
    cy.location("pathname").should("eq", "/admin");

    // Verify that the token exists
    cy.window().should((win) => {
      expect(win.localStorage.getItem("token"))
        .to.be.a("string")
        .and.not.be.empty;
    });

    // Sign out
    cy.contains("button", "Sign Out").click();

    // Verify redirection to Sign In
    cy.location("pathname").should("eq", "/signin");

    // Verify that the token has been removed
    cy.window().should((win) => {
      expect(win.localStorage.getItem("token"))
        .to.be.null;
    });

    // Verify navigation changes
    cy.contains("a", "Admin Dashboard").should("not.exist");
    cy.contains("button", "Sign Out").should("not.exist");
    cy.contains("a", "Sign In").should("be.visible");
    cy.contains("a", "Sign Up").should("be.visible");

    // Attempt to access a protected page
    cy.visit("/admin");

    // Verify that access is denied
    cy.location("pathname").should("eq", "/signin");
  });
});
