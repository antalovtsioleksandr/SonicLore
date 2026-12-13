import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { AddAlbumPage } from './AddAlbumPage';

describe('<AddAlbumPage />', () => {
  it('рендерить форму та дозволяє користувачу заповнювати поля', () => {
    cy.mount(
        <MemoryRouter>
          <AddAlbumPage />
        </MemoryRouter>
    );

    cy.contains('ADD TO ARCHIVE').should('be.visible');

    cy.get('input[placeholder*="Album Title"]').type('LUX').should('have.value', 'LUX');
    cy.get('input[placeholder*="Artist Name"]').type('Rosalía').should('have.value', 'Rosalía');
    cy.get('input[placeholder*="Release Year"]').clear().type('2026').should('have.value', '2026');

    cy.contains('Add Album').should('be.visible');
  });
});