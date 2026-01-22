export const RankDisplay = ({
  rank,
  previousRank,
  size = 'md',
  showChange = true,
  className = '',
}) => {
  const getRankChange = () => {
    if (!previousRank || rank === previousRank) {
      return { symbol: '-', color: 'text-zinc-600' };
    }
    if (rank < previousRank) {
      return { symbol: `+${previousRank - rank}`, color: 'text-emerald-400' };
    }
    return { symbol: `-${rank - previousRank}`, color: 'text-red-400' };
  };

  const change = getRankChange();

  const sizes = {
    sm: {
      rank: 'text-2xl',
      change: 'text-xs',
    },
    md: {
      rank: 'text-3xl',
      change: 'text-sm',
    },
    lg: {
      rank: 'text-5xl',
      change: 'text-base',
    },
  };

  const isTopRank = rank <= 3;

  return (
    <div className={`flex items-baseline gap-1 ${className}`}>
      <span
        className={`
          font-black tabular-nums tracking-tight
          ${sizes[size].rank}
          ${isTopRank ? 'rank-number-top' : 'text-white'}
        `}
        style={!isTopRank ? { textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)' } : {}}
      >
        {String(rank).padStart(2, '0')}
      </span>
      {showChange && previousRank && (
        <span className={`font-bold ${change.color} ${sizes[size].change}`}>
          {change.symbol}
        </span>
      )}
    </div>
  );
};

export const ScoreDisplay = ({
  score,
  label,
  size = 'md',
  className = '',
}) => {
  const sizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <div className={`text-right ${className}`}>
      <div className={`font-bold text-white tabular-nums ${sizes[size]}`}>
        {score}
      </div>
      {label && (
        <div className="text-[10px] text-zinc-600 uppercase tracking-wider">
          {label}
        </div>
      )}
    </div>
  );
};

export const StreakBadge = ({
  weeks,
  className = '',
}) => {
  if (!weeks || weeks < 3) return null;

  const isElite = weeks >= 10;
  const isStrong = weeks >= 7;

  return (
    <span
      className={`
        inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full
        ${isElite
          ? 'bg-gradient-to-r from-amber-500/30 to-amber-400/20 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(251,191,36,0.3)]'
          : isStrong
            ? 'bg-amber-500/20 text-amber-500 border border-amber-500/20'
            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
        }
        ${className}
      `}
    >
      <span className="text-[10px]">{isElite ? '🔥' : '⚡'}</span>
      <span>{weeks}W</span>
    </span>
  );
};

export default RankDisplay;
