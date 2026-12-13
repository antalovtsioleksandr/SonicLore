import React from 'react';
import { ReviewItem } from './AlbumPage';

describe('<ReviewItem />', () => {
  const mockReview = {
    id: 101,
    title: 'Шедевр',
    text: 'Чудовий альбом',
    date: '2026-11-08',
    votes: 1
  };

  it('рендерить відгук та реагує на голосування', () => {
    cy.mount(<ReviewItem review={mockReview} />);

    cy.contains('Шедевр').should('be.visible');
    cy.contains('1').should('be.visible');

    cy.contains('▲').click();
    cy.contains('2').should('be.visible');
  });
});