import { render, screen } from '@testing-library/react';
import { Card } from '../../../src/components/ui/Card/Card';

describe('Card', () => {
  it('renders title in an h3 element', () => {
    render(<Card title="Регистрация компании" description="Полное сопровождение" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Регистрация компании');
  });

  it('renders description text', () => {
    render(<Card title="Title" description="Описание услуги" />);
    expect(screen.getByText('Описание услуги')).toBeInTheDocument();
  });

  it('renders as an article element', () => {
    render(<Card title="Title" description="Description" />);
    expect(screen.getByRole('article')).toBeInTheDocument();
  });
});
