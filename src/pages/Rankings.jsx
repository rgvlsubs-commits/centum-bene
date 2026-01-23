import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { GradeBadgeRow, GradeDisplay } from '../components/ui/GradeBadge';
import { RankDisplay, ScoreDisplay, StreakBadge } from '../components/ui/RankDisplay';
import { PillarIcon, ChevronDownIcon, ScienceIcon, ChartIcon, UserIcon } from '../components/icons/PillarIcons';
import { useApp } from '../context/AppContext';
import { mockRankings, PILLAR_ORDER, CATEGORIES } from '../data/mockData';

const Rankings = ({ isDemo = false }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useApp();
  const [rankingType, setRankingType] = useState('power');
  const [sortCategory, setSortCategory] = useState('overall');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [expandedUser, setExpandedUser] = useState(null);

  const getSortedRankings = () => {
    let sorted = [...mockRankings];
    if (sortCategory === 'overall') {
      sorted.sort((a, b) =>
        rankingType === 'power' ? b.powerScore - a.powerScore : b.weeklyScore - a.weeklyScore
      );
    } else {
      sorted.sort((a, b) => b.pillars[sortCategory].score - a.pillars[sortCategory].score);
    }
    return sorted.map((user, index) => ({ ...user, displayRank: index + 1 }));
  };

  const sortedRankings = getSortedRankings();

  const getStressColor = (stress) => {
    if (stress === 'low') return 'text-emerald-400';
    if (stress === 'moderate') return 'text-amber-400';
    return 'text-red-400';
  };

  const getScreenColor = (screen) => {
    if (screen === '5hr' || screen === '5+hr') return 'text-red-400';
    if (screen === '4hr') return 'text-orange-400';
    return 'text-zinc-300';
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-white/5">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="relative px-4 py-6">
          <div className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-1">
            Week 12 • January 2026
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            {rankingType === 'power' ? 'Power Rankings' : 'This Week'}
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Work Smart. Live Long. Together.
          </p>
        </div>

        {/* Science & Scoring Buttons */}
        <div className="px-4 pb-3 flex gap-2">
          <Card
            hover
            onClick={() => navigate('/science')}
            className="p-3 flex-1"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                <ScienceIcon size={16} />
              </div>
              <span className="font-medium text-white text-sm">The Science</span>
            </div>
          </Card>
          <Card
            hover
            onClick={() => navigate('/how-scoring-works')}
            className="p-3 flex-1"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-500 font-bold text-xs">
                ?
              </div>
              <span className="font-medium text-white text-sm">Scoring</span>
            </div>
          </Card>
        </div>

        {/* Toggle: Power vs Weekly */}
        <div className="px-4 pb-3 relative z-10">
          <div className="flex bg-dark-800 rounded-lg p-1 border border-white/5">
            <button
              type="button"
              onClick={() => setRankingType('power')}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                rankingType === 'power'
                  ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Power Ranking
            </button>
            <button
              type="button"
              onClick={() => setRankingType('weekly')}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                rankingType === 'weekly'
                  ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              This Week
            </button>
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="px-4 pb-3 relative">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <span>Sort: {CATEGORIES.find((c) => c.id === sortCategory)?.label}</span>
            <ChevronDownIcon
              size={16}
              className={`transition-transform ${showSortMenu ? 'rotate-180' : ''}`}
            />
          </button>
          {showSortMenu && (
            <Card className="absolute top-full left-4 mt-1 z-20 py-1 min-w-[150px]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSortCategory(cat.id);
                    setShowSortMenu(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors ${
                    sortCategory === cat.id ? 'text-amber-500' : 'text-zinc-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </Card>
          )}
        </div>

        {/* Pillar Legend */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span>Pillars:</span>
            {PILLAR_ORDER.map((p) => (
              <div key={p} className="flex items-center gap-1 text-zinc-400" title={p}>
                <PillarIcon type={p} size={12} />
              </div>
            ))}
          </div>
        </div>

        {/* Check-in Buttons or Demo Banner */}
        {isDemo ? (
          <div className="px-4 pb-4 space-y-3">
            <Button fullWidth onClick={() => navigate('/demo/daily-check-in')}>
              Try the Daily Check-In
            </Button>
            <Card className="p-4 bg-amber-500/10 border-amber-500/20">
              <div className="text-center">
                <div className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-1">
                  Demo Mode
                </div>
                <p className="text-zinc-400 text-sm mb-3">
                  This is sample data. Sign up to start tracking with your friends.
                </p>
                <Button variant="secondary" fullWidth onClick={() => navigate('/signup')}>
                  Get Started
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          <div className="px-4 pb-4 flex gap-2">
            <Button fullWidth onClick={() => navigate('/daily-check-in')}>
              Daily Check-In
            </Button>
            <button
              onClick={() => navigate('/weekly-check-in')}
              className="flex-1 py-3 px-4 rounded-lg font-bold bg-gradient-to-br from-sky-500 to-sky-600 text-black transition-all duration-200 hover:from-sky-400 hover:to-sky-500 shadow-lg shadow-sky-500/20"
            >
              Weekly Check-In
            </button>
          </div>
        )}
      </header>

      {/* Rankings List */}
      <div className="divide-y divide-zinc-800">
        {sortedRankings.map((user, index) => {
          const score = rankingType === 'power' ? user.powerScore : user.weeklyScore;
          const rank =
            sortCategory === 'overall'
              ? rankingType === 'power'
                ? user.rank
                : user.weeklyRank
              : user.displayRank;
          const expanded = expandedUser === user.id;
          const isOddRow = index % 2 === 1;

          return (
            <div
              key={user.id}
              className={`${user.isCurrentUser ? 'current-user-card bg-amber-500/5' : isOddRow ? 'bg-white/[0.02]' : ''}`}
            >
              {/* Main Row */}
              <div
                className="px-4 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                onClick={() => setExpandedUser(expanded ? null : user.id)}
              >
                <div className="flex items-center gap-3">
                  <RankDisplay
                    rank={rank}
                    previousRank={sortCategory === 'overall' ? user.previousRank : undefined}
                    showChange={sortCategory === 'overall'}
                    size="sm"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className={`font-semibold ${
                          user.isCurrentUser ? 'text-amber-500' : 'text-white'
                        }`}
                      >
                        {user.name === 'You' ? 'You' : `${user.name.split(' ')[0]} ${user.name.split(' ')[1]?.[0] || ''}.`}
                      </span>
                      <StreakBadge weeks={user.streak} />
                    </div>
                    <GradeBadgeRow
                      pillars={user.pillars}
                      highlightedPillar={sortCategory !== 'overall' ? sortCategory : undefined}
                      size="lg"
                    />
                  </div>

                  <ScoreDisplay
                    score={score}
                    label={rankingType === 'power' ? 'PWR' : 'WK'}
                    size="sm"
                  />

                  <ChevronDownIcon
                    size={18}
                    className={`text-zinc-600 transition-transform ${expanded ? 'rotate-180' : ''}`}
                  />
                </div>
              </div>

              {/* Expanded Details */}
              {expanded && (
                <div className="px-4 pb-5 border-t border-white/5 animate-slide-up">
                  <p className="text-zinc-400 text-sm py-4 italic">"{user.summary}"</p>

                  {rankingType === 'power' && (
                    <div className="mb-4 flex items-center gap-2">
                      <span className="text-xs text-zinc-500">Consistency modifier:</span>
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded ${
                          user.consistencyBonus.startsWith('+')
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : user.consistencyBonus.startsWith('-')
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {user.consistencyBonus}
                      </span>
                    </div>
                  )}

                  <div className="text-xs text-zinc-600 uppercase tracking-wider mb-2">
                    Daily Habits
                  </div>
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {PILLAR_ORDER.map((key) => {
                      const data = user.pillars[key];
                      return (
                        <GradeDisplay
                          key={key}
                          grade={data.grade}
                          pillarType={key}
                          detail={data.detail}
                        />
                      );
                    })}
                  </div>

                  {user.weekly && (
                    <>
                      <div className="text-xs text-zinc-600 uppercase tracking-wider mb-2">
                        Weekly Lifestyle
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <Card className="p-2.5 text-center">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                            Social
                          </div>
                          <div className="text-sm font-medium text-sky-400">{user.weekly.social}</div>
                        </Card>
                        <Card className="p-2.5 text-center">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                            Nature
                          </div>
                          <div className="text-sm font-medium text-emerald-400">
                            {user.weekly.nature}
                          </div>
                        </Card>
                        <Card className="p-2.5 text-center">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                            Screen
                          </div>
                          <div className={`text-sm font-medium ${getScreenColor(user.weekly.screen)}`}>
                            {user.weekly.screen}
                          </div>
                        </Card>
                        <Card className="p-2.5 text-center">
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                            Stress
                          </div>
                          <div className={`text-sm font-medium ${getStressColor(user.weekly.stress)}`}>
                            {user.weekly.stress}
                          </div>
                        </Card>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-white/5 px-4 py-4 space-y-2">
        <Card hover onClick={() => navigate(isDemo ? '/demo/trends' : '/trends')} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ChartIcon size={20} className="text-zinc-400" />
              <span className="font-medium text-white">Rankings Over Time</span>
            </div>
            <span className="text-zinc-600">→</span>
          </div>
        </Card>
        <Card hover onClick={() => navigate(isDemo ? '/demo/my-trends' : '/my-trends')} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <UserIcon size={20} className="text-zinc-400" />
              <span className="font-medium text-white">My Trends</span>
            </div>
            <span className="text-zinc-600">→</span>
          </div>
        </Card>
      </div>

      {/* Sign-up prompt for demo or non-authenticated users */}
      {(isDemo || !isAuthenticated) && (
        <div className="px-4 pb-6">
          <Card className="relative overflow-hidden p-5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-[60px]" />
            <div className="relative">
              <p className="text-zinc-300 text-sm mb-4">
                Ready to start your own longevity journey with friends?
              </p>
              <div className="flex gap-2">
                <Button fullWidth onClick={() => navigate('/signup')}>
                  Get Started
                </Button>
                <Button variant="ghost" onClick={() => navigate('/')}>
                  ← Back
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Rankings;
