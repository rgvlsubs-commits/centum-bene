export const ProgressBar = ({
  value = 0,
  max = 100,
  variant = 'amber',
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const variants = {
    amber: 'from-amber-500 to-amber-400',
    sky: 'from-sky-500 to-sky-400',
    emerald: 'from-emerald-500 to-emerald-400',
  };

  const glowColors = {
    amber: 'shadow-[0_0_10px_rgba(251,191,36,0.5)]',
    sky: 'shadow-[0_0_10px_rgba(56,189,248,0.5)]',
    emerald: 'shadow-[0_0_10px_rgba(52,211,153,0.5)]',
  };

  const sizes = {
    sm: 'h-0.5',
    md: 'h-1',
    lg: 'h-2',
  };

  return (
    <div className={className}>
      <div className={`progress-bar ${sizes[size]}`}>
        <div
          className={`
            ${sizes[size]} rounded-full transition-all duration-500 ease-out
            bg-gradient-to-r ${variants[variant]} ${glowColors[variant]}
          `}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-zinc-500 text-right">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  );
};

export const StepProgress = ({
  current,
  total,
  variant = 'amber',
  className = '',
}) => {
  return (
    <div className={className}>
      <ProgressBar value={current} max={total} variant={variant} />
      <div className="flex justify-between mt-2">
        <span className="text-xs text-zinc-500">Step {current} of {total}</span>
        <span className="text-xs text-zinc-600 font-mono">{current}/{total}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
