import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AlbumPage } from './AlbumPage';

const mockAlbumData = {
    id: 1,
    title: "Preacher's Daughter",
    artist: "Ethel Cain",
    year: "2022",
    type: "LP",
    image: "cover.jpg",
    reviews: [
        { id: 1, title: "Vocals review", text: "Nice voice", tags: ["Vocals"] },
        { id: 2, title: "Storyline review", text: "Great plot", tags: ["Storyline"] }
    ]
};

describe('AlbumPage Component Filtering', () => {
    beforeEach(() => {
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockAlbumData,
        });
    });

    it('фільтрує відгуки при натисканні на тег Vocals', async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={['/catalog/1']}>
                <Routes>
                    <Route path="/catalog/:id" element={<AlbumPage />} />
                </Routes>
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText("Preacher's Daughter")).toBeInTheDocument();
        });

        expect(screen.getByText("Vocals review")).toBeInTheDocument();
        expect(screen.getByText("Storyline review")).toBeInTheDocument();

        const vocalsTab = screen.getByText('Vocals');
        await user.click(vocalsTab);

        expect(screen.getByText("Vocals review")).toBeInTheDocument();
        expect(screen.queryByText("Storyline review")).not.toBeInTheDocument();
    });
});