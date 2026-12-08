describe('E2E: Створення нового альбому', () => {
    it('користувач заповнює форму додавання альбому та перенаправляється на його сторінку', () => {
        cy.visit('/add-album');

        cy.contains('ADD TO ARCHIVE').should('be.visible');

        const testTitle = `Album_${Date.now()}`;
        const testArtist = 'Test Artist';

        cy.get('input[placeholder*="Album Title"]').type(testTitle);
        cy.get('input[placeholder*="Artist Name"]').type(testArtist);
        cy.get('input[placeholder*="Release Year"]').clear().type('2026');
        cy.get('select').select('LP');
        cy.get('input[placeholder*="Cover Image URL"]').type('https://placehold.co/400x400');

        cy.contains('button', 'Add Album').click();

        cy.url().should('include', '/catalog/');
        cy.contains(testTitle).should('be.visible');
        cy.contains(testArtist).should('be.visible');
    });
});