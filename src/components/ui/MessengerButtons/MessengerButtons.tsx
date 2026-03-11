import './MessengerButtons.scss';

interface MessengerButtonsProps {
  whatsappNumber: string;
  telegramHandle: string;
  whatsappLabel: string;
  telegramLabel: string;
}

export function MessengerButtons({ whatsappNumber, telegramHandle, whatsappLabel, telegramLabel }: MessengerButtonsProps) {
  return (
    <div className="messenger-buttons">
      <a
        href={`https://wa.me/${whatsappNumber}`}
        className="messenger-buttons__btn messenger-buttons__btn--whatsapp"
        target="_blank"
        rel="noopener noreferrer"
      >
        {whatsappLabel}
      </a>
      <a
        href={`https://t.me/${telegramHandle}`}
        className="messenger-buttons__btn messenger-buttons__btn--telegram"
        target="_blank"
        rel="noopener noreferrer"
      >
        {telegramLabel}
      </a>
    </div>
  );
}
