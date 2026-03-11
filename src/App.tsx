import { content } from './content/index';
import { Header } from './components/ui/Header/Header';
import { Button } from './components/ui/Button/Button';
import { Card } from './components/ui/Card/Card';
import { SectionWrapper } from './components/ui/SectionWrapper/SectionWrapper';
import { MessengerButtons } from './components/ui/MessengerButtons/MessengerButtons';
import './App.scss';

export default function App() {
  return (
    <>
      <Header />

      <main>
        <SectionWrapper id="hero">
          <h1 className="hero__headline">{content.hero.headline}</h1>
          <p className="hero__subheadline">{content.hero.subheadline}</p>
          <Button href="#contact">{content.hero.cta}</Button>
        </SectionWrapper>

        <SectionWrapper id="services">
          <h2>{content.services.heading}</h2>
          <div className="services__grid">
            {content.services.items.slice(0, 3).map((item) => (
              <Card key={item.id} title={item.title} description={item.description} />
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="contact">
          <h2>{content.contact.heading}</h2>
          <p>{content.contact.subheading}</p>
          <MessengerButtons
            whatsappNumber="79001234567"
            telegramHandle="lawyeruae"
            whatsappLabel={content.contact.whatsappLabel}
            telegramLabel={content.contact.telegramLabel}
          />
        </SectionWrapper>

        <SectionWrapper id="about">
          <h2>{content.about.heading}</h2>
          <p>{content.about.bio}</p>
          <p>{content.about.experience}</p>
          <p>Юрисдикции: {content.about.jurisdictions.join(', ')}</p>
          <ul>
            {content.whyMe.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </SectionWrapper>
      </main>
    </>
  );
}
