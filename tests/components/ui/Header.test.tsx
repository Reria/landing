import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from '../../../src/components/ui/Header/Header';

describe('Header', () => {
  it('renders all 4 nav links from content module', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Об адвокате' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Услуги' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Почему я' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Контакты' })).toBeInTheDocument();
  });

  it('renders hamburger button with aria-label "Открыть меню"', () => {
    render(<Header />);
    expect(
      screen.getByRole('button', { name: 'Открыть меню' })
    ).toBeInTheDocument();
  });

  it('clicking hamburger sets aria-expanded="true" on the button', async () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: 'Открыть меню' });
    await userEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');
  });

  it('clicking hamburger again sets aria-expanded="false"', async () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: 'Открыть меню' });
    await userEvent.click(hamburger);
    const closeButton = screen.getByRole('button', { name: 'Закрыть меню' });
    await userEvent.click(closeButton);
    expect(
      screen.getByRole('button', { name: 'Открыть меню' })
    ).toHaveAttribute('aria-expanded', 'false');
  });

  it('nav link click closes the mobile menu', async () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: 'Открыть меню' });
    await userEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');
    const navLink = screen.getByRole('link', { name: 'Услуги' });
    await userEvent.click(navLink);
    expect(
      screen.getByRole('button', { name: 'Открыть меню' })
    ).toHaveAttribute('aria-expanded', 'false');
  });
});
