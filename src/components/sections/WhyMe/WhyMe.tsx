import { useContent } from '../../../context/LanguageContext';
import { SectionWrapper } from '../../ui/SectionWrapper/SectionWrapper';
import './WhyMe.scss';

export function WhyMe() {
  const content = useContent();

  return (
    <SectionWrapper id="why-me" className="why-me">
      <h2 className="why-me__heading">{content.whyMe.heading}</h2>
      <ul className="why-me__list">
        {content.whyMe.points.map((point, i) => (
          <li key={i} className="why-me__item">
            <span className="why-me__number">{String(i + 1).padStart(2, '0')}</span>
            <p className="why-me__text">{point}</p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
