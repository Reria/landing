import { render, screen } from '@testing-library/react';
import { MessengerButtons } from '../../../src/components/ui/MessengerButtons/MessengerButtons';

describe('MessengerButtons', () => {
  const defaultProps = {
    whatsappNumber: '79001234567',
    telegramHandle: 'lawyeruae',
    whatsappLabel: 'WhatsApp',
    telegramLabel: 'Telegram',
  };

  it('renders WhatsApp link with correct href', () => {
    render(<MessengerButtons {...defaultProps} />);
    const link = screen.getByRole('link', { name: 'WhatsApp' });
    expect(link).toHaveAttribute('href', 'https://wa.me/79001234567');
  });

  it('renders Telegram link with correct href', () => {
    render(<MessengerButtons {...defaultProps} />);
    const link = screen.getByRole('link', { name: 'Telegram' });
    expect(link).toHaveAttribute('href', 'https://t.me/lawyeruae');
  });

  it('WhatsApp link has target="_blank" and rel="noopener noreferrer"', () => {
    render(<MessengerButtons {...defaultProps} />);
    const link = screen.getByRole('link', { name: 'WhatsApp' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('Telegram link has target="_blank" and rel="noopener noreferrer"', () => {
    render(<MessengerButtons {...defaultProps} />);
    const link = screen.getByRole('link', { name: 'Telegram' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders label text from props', () => {
    render(
      <MessengerButtons
        whatsappNumber="79001234567"
        telegramHandle="lawyeruae"
        whatsappLabel="Написать в WhatsApp"
        telegramLabel="Написать в Telegram"
      />
    );
    expect(screen.getByText('Написать в WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('Написать в Telegram')).toBeInTheDocument();
  });
});
