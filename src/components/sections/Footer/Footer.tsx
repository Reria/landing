import { useContent } from '../../../context/LanguageContext';
import './Footer.scss';

export function Footer() {
  const content = useContent();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <span className="footer__logo">{content.brand}</span>
          <p className="footer__tagline">{content.brandTagline}</p>
        </div>

        <div className="footer__contacts">
          <a href={`tel:${content.footer.phone.replace(/\D/g, '')}`} className="footer__link">
            {content.footer.phone}
          </a>
          <a href={`mailto:${content.footer.email}`} className="footer__link">
            {content.footer.email}
          </a>
        </div>

        <p className="footer__copyright">{content.footer.copyright}</p>
      </div>
    </footer>
  );
}
