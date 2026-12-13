describe('E2E: Написання та публікація відгуку', () => {
    it('дозволяє пройти весь шлях від сторінки альбому до публікації відгуку', () => {
        cy.visit('/catalog/1');

        cy.contains('✎ Write Review').click();
        cy.url().should('include', '/editor/1');

        cy.contains('button', 'Vocals').click();

        const reviewTitle = `E2E Review ${Date.now()}`;

        cy.get('input[placeholder*="Article Title"]').type(reviewTitle);
        cy.get('textarea[placeholder*="Write your article..."]').type('Great album with incredible vocals.');

        cy.contains('button', 'Publish').click();

        cy.url().should('include', '/catalog/1');

        cy.contains(reviewTitle).should('be.visible');
    });
});