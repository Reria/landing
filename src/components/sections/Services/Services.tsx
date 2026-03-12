import { useContent } from '../../../context/LanguageContext';
import { SectionWrapper } from '../../ui/SectionWrapper/SectionWrapper';
import { Card } from '../../ui/Card/Card';
import './Services.scss';

// Row 1: white - cream - navy | Row 2: cream - navy - white | Row 3: navy - white - cream
const cardPattern: Array<'light' | 'cream' | 'navy'> = [
  'light', 'cream', 'navy',
  'cream', 'navy',  'light',
  'navy',  'light', 'cream',
];

export function Services() {
  const content = useContent();

  return (
    <SectionWrapper id="services" className="services">
      <h2 className="services__heading">{content.services.heading}</h2>
      <p className="services__subheading">
        {content.services.subheading}
      </p>
      <div className="services__grid">
        {content.services.items.map((item, i) => (
          <Card
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
            variant={cardPattern[i % cardPattern.length]}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
