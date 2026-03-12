import './Button.scss';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit';
}

export function Button({ children, variant = 'primary', href, onClick, type = 'button' }: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={`btn btn--${variant}`} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={`btn btn--${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
