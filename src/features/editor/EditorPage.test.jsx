import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { EditorPage } from './EditorPage';

describe('EditorPage Tag Selection', () => {
    it('дозволяє вибирати та скасовувати вибір тегів фокусу', async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <EditorPage />
            </MemoryRouter>
        );

        const vocalsTagBtn = screen.getByRole('button', { name: 'Vocals' });

        expect(vocalsTagBtn.className).not.toContain('tagActive');

        await user.click(vocalsTagBtn);
        expect(vocalsTagBtn.className).toContain('tagActive');

        await user.click(vocalsTagBtn);
        expect(vocalsTagBtn.className).not.toContain('tagActive');
    });
});