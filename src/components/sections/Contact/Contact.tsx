import { useState } from 'react';
import { useContent } from '../../../context/LanguageContext';
import { SectionWrapper } from '../../ui/SectionWrapper/SectionWrapper';
import { Button } from '../../ui/Button/Button';
import { MessengerButtons } from '../../ui/MessengerButtons/MessengerButtons';
import './Contact.scss';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const content = useContent();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <SectionWrapper id="contact" className="contact">
      <h2 className="contact__heading">{content.contact.heading}</h2>
      <p className="contact__subheading">{content.contact.subheading}</p>

      <div className="contact__wrapper">
        {submitted ? (
          <p className="contact__confirmation">{content.contact.confirmation}</p>
        ) : (
          <form className="contact__form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder={content.contact.fields.name}
              required
              className="contact__input"
            />
            <input
              type="text"
              placeholder={content.contact.fields.contact}
              required
              className="contact__input"
            />
            <textarea
              placeholder={content.contact.fields.message}
              rows={4}
              className="contact__textarea"
            />
            <Button type="submit">{content.contact.fields.submit}</Button>
          </form>
        )}

        <div className="contact__messengers">
          <p className="contact__messengers-label">{content.contact.messengerHeading}</p>
          <MessengerButtons
            whatsappNumber="79001234567"
            telegramHandle="lawyeruae"
            whatsappLabel={content.contact.whatsappLabel}
            telegramLabel={content.contact.telegramLabel}
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
