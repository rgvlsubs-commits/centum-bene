export const Card = ({
  children,
  className = '',
  variant = 'elevated',
  hover = false,
  glow = false,
  onClick,
  ...props
}) => {
  const variants = {
    elevated: 'card-elevated rounded-xl',
    glass: 'card-glass rounded-xl',
    flat: 'bg-dark-800 border border-white/5 rounded-xl',
  };

  const hoverClasses = hover
    ? 'cursor-pointer transition-all duration-300 hover:card-elevated-hover hover:-translate-y-0.5'
    : '';

  const glowClasses = glow ? 'glow-amber' : '';

  return (
    <div
      className={`${variants[variant]} ${hoverClasses} ${glowClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-4 border-b border-white/5 ${className}`}>
    {children}
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-4 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-4 border-t border-white/5 ${className}`}>
    {children}
  </div>
);

export const FeatureCard = ({
  icon,
  title,
  description,
  onClick,
  className = '',
}) => (
  <Card
    hover={!!onClick}
    onClick={onClick}
    className={`p-5 ${className}`}
  >
    <div className="flex items-start gap-4">
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-zinc-400">{description}</p>
        )}
      </div>
    </div>
  </Card>
);

export default Card;
