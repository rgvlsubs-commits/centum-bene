export const Avatar = ({
  initials,
  src,
  alt,
  size = 'md',
  isCurrentUser = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl',
  };

  const baseClasses = `
    rounded-full flex items-center justify-center font-bold
    ${sizeClasses[size]}
    ${isCurrentUser
      ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-lg shadow-amber-500/30'
      : 'bg-gradient-to-br from-dark-700 to-dark-800 text-zinc-300 border border-white/10'
    }
    ${className}
  `;

  if (src) {
    return (
      <img
        src={src}
        alt={alt || initials}
        className={`${baseClasses} object-cover`}
      />
    );
  }

  return (
    <div className={baseClasses}>
      {initials}
    </div>
  );
};

export default Avatar;
