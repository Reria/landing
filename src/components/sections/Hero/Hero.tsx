import { useContent } from '../../../context/LanguageContext';
import { Button } from '../../ui/Button/Button';
import { smoothScrollTo } from '../../../utils/smoothScroll';
import heroImg from '../../../assets/images/img/wttoN7W7azU.jpg';
import './Hero.scss';

function handleCtaClick(e: React.MouseEvent) {
  e.preventDefault();
  smoothScrollTo('#contact');
}

export function Hero() {
  const content = useContent();

  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__headline">{content.hero.headline}</h1>
          <p className="hero__subheadline">{content.hero.subheadline}</p>
          <div className="hero__actions">
            <Button href="#contact" onClick={handleCtaClick}>{content.hero.cta}</Button>
          </div>
        </div>
        <div className="hero__image">
          <img src={heroImg} alt={content.hero.imageAlt} />
        </div>
      </div>
    </section>
  );
}
