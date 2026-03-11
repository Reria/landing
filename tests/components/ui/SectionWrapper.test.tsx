import { render, screen } from '@testing-library/react';
import { SectionWrapper } from '../../../src/components/ui/SectionWrapper/SectionWrapper';

describe('SectionWrapper', () => {
  it('renders a section element with the given id attribute', () => {
    render(<SectionWrapper id="services"><p>Content</p></SectionWrapper>);
    expect(document.querySelector('section#services')).toBeInTheDocument();
  });

  it('renders children inside the section', () => {
    render(<SectionWrapper id="about"><p>About content</p></SectionWrapper>);
    expect(screen.getByText('About content')).toBeInTheDocument();
  });

  it('applies additional className when provided', () => {
    render(<SectionWrapper id="hero" className="section--hero"><p>Hero</p></SectionWrapper>);
    const section = document.querySelector('section#hero');
    expect(section).toHaveClass('section--hero');
  });

  it('has a container div inside with class "section-wrapper__container"', () => {
    render(<SectionWrapper id="contact"><p>Contact</p></SectionWrapper>);
    expect(document.querySelector('.section-wrapper__container')).toBeInTheDocument();
  });
});
