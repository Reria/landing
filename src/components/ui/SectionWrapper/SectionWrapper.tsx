import './SectionWrapper.scss';

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  return (
    <section id={id} className={`section-wrapper ${className}`.trim()}>
      <div className="section-wrapper__container">
        {children}
      </div>
    </section>
  );
}
