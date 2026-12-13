
describe("Add Project", () => {
  it("Successfully adds a new project", () => {

    const title = `Cypress Test Project ${Date.now()}`;

    // Sign in
    cy.visit("/signin");
    cy.get("#email").type("hashtest@example.com");
    cy.get("#password").type("UpdatedPassword123", {
      log: false,
    });
    cy.get('button[type="submit"]').click();

    // Verify successful sign-in
    cy.location("pathname").should("eq", "/admin");

    // Navigate to Manage Projects
    cy.get('a[href="/admin/projects"]').click();

    // Open Add Project form
    cy.contains("a", "Add Project").click();

    // Fill out project details
    cy.get('input[name="title"]').type(title);

    cy.get('input[name="completion"]')
      .type("2026-12-12");

    cy.get('textarea[name="description"]')
      .type("Project created through Cypress automated testing.");

    // Monitor the create project request
    cy.intercept("POST", "**/api/projects")
      .as("addProject");

    // Save the project
    cy.contains("button", "Save").click();

    // Verify successful API response
    cy.wait("@addProject")
      .its("response.statusCode")
      .should("eq", 200);

    // Verify redirection to the projects list
    cy.location("pathname")
      .should("eq", "/admin/projects");

    // Verify the new project appears
    cy.contains(".item-title", title)
      .should("be.visible");
  });
});
