import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../../../src/components/ui/Button/Button';

describe('Button', () => {
  it('renders children text inside a button element', () => {
    render(<Button>Получить консультацию</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Получить консультацию');
  });

  it('renders as anchor when href provided', () => {
    render(<Button href="#contact">Перейти</Button>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#contact');
  });

  it('applies btn--primary class by default', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn--primary');
  });

  it('applies btn--secondary class when variant="secondary"', () => {
    render(<Button variant="secondary">Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn--secondary');
  });

  it('calls onClick handler when clicked', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('sets type="submit" when type prop is "submit"', () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });
});
