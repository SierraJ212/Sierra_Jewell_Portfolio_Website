
describe("Edit Project", () => {
  it("Successfully edits an existing project", () => {

    const title = `Cypress Edit Test ${Date.now()}`;
    const updatedTitle = `${title} Updated`;

    // Sign in
    cy.visit("/signin");
    cy.get("#email").type("hashtest@example.com");
    cy.get("#password").type("UpdatedPassword123", {
      log: false,
    });
    cy.get('button[type="submit"]').click();

    cy.location("pathname").should("eq", "/admin");

    // Navigate to Manage Projects
    cy.get('a[href="/admin/projects"]').click();

    // Create a temporary project to edit
    cy.contains("a", "Add Project").click();

    cy.get('input[name="title"]').type(title);
    cy.get('input[name="completion"]').type("2026-12-12");
    cy.get('textarea[name="description"]')
      .type("Original project description.");

    cy.intercept("POST", "**/api/projects").as("createProject");

    cy.contains("button", "Save").click();

    cy.wait("@createProject").then(({ response }) => {
      expect(response.statusCode).to.equal(200);

      const projectId = response.body.data.id;

      // Open the temporary project's Edit page
      cy.get(`a[href="/admin/projects/${projectId}/edit"]`)
        .click();

      // Verify original title
      cy.get('input[name="title"]')
        .should("have.value", title);

      // Update project details
      cy.get('input[name="title"]')
        .clear()
        .type(updatedTitle);

      cy.get('textarea[name="description"]')
        .clear()
        .type("Updated through Cypress automated testing.");

      // Monitor the update request
      cy.intercept("PUT", `**/api/projects/${projectId}`)
        .as("editProject");

      // Save the changes
      cy.contains("button", "Save").click();

      // Verify successful update
      cy.wait("@editProject")
        .its("response.statusCode")
        .should("eq", 200);

      // Verify redirection
      cy.location("pathname")
        .should("eq", "/admin/projects");

      // Verify the updated project appears
      cy.contains(".item-title", updatedTitle)
        .should("be.visible");
    });
  });
});
