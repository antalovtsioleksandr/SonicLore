describe('E2E: Навігація по каталогу та перегляд альбому', () => {
    beforeEach(() => {
        cy.visit('/catalog');
    });

    it('відображає список альбомів та дозволяє перейти на сторінку конкретного альбому', () => {
        cy.contains(/Catalog|Archive/i).should('be.visible');
        cy.contains("Preacher's Daughter").click();
        cy.url().should('include', '/catalog/');
        cy.contains("Preacher's Daughter").should('be.visible');
        cy.contains("Ethel Cain").should('be.visible');
    });

    it('дозволяє фільтрувати відгуки за тегами', () => {
        cy.visit('/catalog/1');
        cy.contains('Vocals').click();
        cy.contains('Vocals').should('be.visible');
    });
});