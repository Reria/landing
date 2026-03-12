import { useContent } from '../../../context/LanguageContext';
import { SectionWrapper } from '../../ui/SectionWrapper/SectionWrapper';
import heroImg from '../../../assets/images/img/wttoN7W7azU.jpg';
import './About.scss';

export function About() {
  const content = useContent();

  return (
    <SectionWrapper id="about" className="about">
      <div className="about__grid">
        <div className="about__image">
          <img src={heroImg} alt={content.about.imageAlt} />
        </div>
        <div className="about__content">
          <h2 className="about__heading">{content.about.heading}</h2>
          <p className="about__bio">{content.about.bio}</p>
          <div className="about__stats">
            <div className="about__stat">
              <span className="about__stat-value">20+</span>
              <span className="about__stat-label">{content.about.statsYears}</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-value">3</span>
              <span className="about__stat-label">{content.about.statsJurisdictions}</span>
            </div>
          </div>
          <div className="about__jurisdictions">
            {content.about.jurisdictions.map((j) => (
              <span key={j} className="about__jurisdiction">{j}</span>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
