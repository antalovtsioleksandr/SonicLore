import React from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AlbumPage } from './AlbumPage';

describe('<AlbumPage />', () => {
  it('відображає сторінку альбому та кнопки фільтрів', () => {
    cy.viewport(1280, 720);

    cy.intercept('GET', 'http://localhost:5000/api/albums/1', {
      statusCode: 200,
      body: {
        id: 1,
        title: "Preacher's Daughter",
        artist: "Ethel Cain",
        year: "2022",
        type: "LP",
        image: "https://example.com/cover.jpg",
        reviews: [
          { id: 101, title: "Vocals Review", text: "Amazing voice", tags: ["Vocals"] }
        ]
      }
    }).as('getAlbum');

    cy.mount(
        <MemoryRouter initialEntries={['/catalog/1']}>
          <Routes>
            <Route path="/catalog/:id" element={<AlbumPage />} />
          </Routes>
        </MemoryRouter>
    );

    cy.wait('@getAlbum');

    cy.contains("Preacher's Daughter").scrollIntoView().should('exist');
    cy.contains("Vocals Review").should('be.visible');
  });
});