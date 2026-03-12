import './Card.scss';

interface CardProps {
  title: string;
  description: string;
  icon?: string;
  variant?: 'light' | 'cream' | 'gold' | 'navy';
}

export function Card({ title, description, icon, variant = 'light' }: CardProps) {
  return (
    <article className={`card card--${variant}`}>
      {icon && <span className="card__icon">{icon}</span>}
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
    </article>
  );
}
