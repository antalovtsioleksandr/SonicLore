import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ReviewItem } from './AlbumPage';

const mockReview = {
    id: 101,
    title: "Шедевр",
    text: "Чудовий альбом",
    date: "2026-11-08",
    votes: 1
};

describe('ReviewItem Component', () => {
    it('коректно відображає початкові дані відгуку та рейтинг', () => {
        render(<ReviewItem review={mockReview} />);

        expect(screen.getByText('Шедевр')).toBeInTheDocument();
        expect(screen.getByText('Чудовий альбом')).toBeInTheDocument();
        expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('збільшує рейтинг при кліку на стрілочку вгору', async () => {
        const user = userEvent.setup();
        render(<ReviewItem review={mockReview} />);

        const upvoteBtn = screen.getByText('▲');
        await user.click(upvoteBtn);

        expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('зменшує рейтинг при кліку на стрілочку вниз', async () => {
        const user = userEvent.setup();
        render(<ReviewItem review={mockReview} />);

        const downvoteBtn = screen.getByText('▼');
        await user.click(downvoteBtn);

        expect(screen.getByText('0')).toBeInTheDocument();
    });
});