import { PillarIcon } from '../icons/PillarIcons';

const getGradeClass = (grade) => {
  if (grade.startsWith('A')) return 'grade-a';
  if (grade.startsWith('B')) return 'grade-b';
  if (grade.startsWith('C')) return 'grade-c';
  if (grade.startsWith('D')) return 'grade-d';
  return 'grade-f';
};

const getGradeColor = (grade) => {
  if (grade.startsWith('A')) return 'text-emerald-400';
  if (grade.startsWith('B')) return 'text-sky-400';
  if (grade.startsWith('C')) return 'text-amber-400';
  if (grade.startsWith('D')) return 'text-orange-400';
  return 'text-red-400';
};

const getGradeBgColor = (grade) => {
  if (grade.startsWith('A')) return 'bg-emerald-500/15 border-emerald-500/30';
  if (grade.startsWith('B')) return 'bg-sky-500/15 border-sky-500/30';
  if (grade.startsWith('C')) return 'bg-amber-500/15 border-amber-500/30';
  if (grade.startsWith('D')) return 'bg-orange-500/15 border-orange-500/30';
  return 'bg-red-500/15 border-red-500/30';
};

const pillarLabels = {
  movement: 'Move',
  sleep: 'Sleep',
  diet: 'Diet',
  supplements: 'Supps',
  alcohol: 'Alc',
};

export const GradeBadge = ({
  grade,
  pillarType,
  showIcon = true,
  showLabel = false,
  size = 'md',
  highlighted = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1 gap-1',
    md: 'text-sm px-2.5 py-1.5 gap-1.5',
    lg: 'text-base px-3 py-2 gap-2',
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 18,
  };

  return (
    <div
      className={`
        inline-flex items-center rounded-md border font-bold
        ${getGradeBgColor(grade)} ${getGradeColor(grade)}
        ${sizeClasses[size]}
        ${highlighted ? 'ring-2 ring-amber-500 ring-offset-1 ring-offset-dark-950' : ''}
        ${className}
      `}
      title={pillarType ? pillarType.charAt(0).toUpperCase() + pillarType.slice(1) : undefined}
    >
      {showIcon && pillarType && (
        <PillarIcon type={pillarType} size={iconSizes[size]} />
      )}
      {showLabel && pillarType && (
        <span className="text-[10px] uppercase tracking-wide opacity-70">
          {pillarLabels[pillarType]}
        </span>
      )}
      <span>{grade}</span>
    </div>
  );
};

export const GradeBadgeRow = ({
  pillars,
  pillarOrder = ['movement', 'sleep', 'diet', 'supplements', 'alcohol'],
  highlightedPillar,
  size = 'md',
  showLabels = false,
  className = '',
}) => {
  const gapSizes = {
    sm: 'gap-1',
    md: 'gap-1.5',
    lg: 'gap-2',
  };

  return (
    <div className={`flex flex-wrap ${gapSizes[size] || 'gap-1.5'} ${className}`}>
      {pillarOrder.map((key) => {
        const data = pillars[key];
        if (!data) return null;
        return (
          <GradeBadge
            key={key}
            grade={data.grade}
            pillarType={key}
            highlighted={highlightedPillar === key}
            size={size}
            showLabel={showLabels}
          />
        );
      })}
    </div>
  );
};

export const GradeDisplay = ({
  grade,
  label,
  detail,
  pillarType,
  className = '',
}) => {
  return (
    <div className={`card-elevated rounded-lg p-3 text-center ${className}`}>
      {pillarType && (
        <div className={`flex justify-center mb-2 ${getGradeColor(grade)}`}>
          <PillarIcon type={pillarType} size={20} />
        </div>
      )}
      {label && (
        <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
          {label}
        </div>
      )}
      <div className={`text-2xl font-bold ${getGradeColor(grade)}`}>
        {grade}
      </div>
      {detail && (
        <div className="text-[10px] text-zinc-500 mt-1 leading-tight">
          {detail}
        </div>
      )}
    </div>
  );
};

export default GradeBadge;
