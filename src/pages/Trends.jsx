import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Avatar } from '../components/ui';
import { ArrowLeftIcon } from '../components/icons/PillarIcons';
import { mockRankings, weeklyHistory } from '../data/mockData';

const Trends = ({ isDemo = false }) => {
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState(null);

  const users = mockRankings.map((u) => ({ name: u.name, avatar: u.avatar, isCurrentUser: u.isCurrentUser }));

  // Get user's rank history
  const getUserHistory = (userName) => {
    return weeklyHistory.map((week) => ({
      week: week.week,
      date: week.date,
      rank: week.rankings[userName],
    }));
  };

  // Calculate stats for a user
  const getUserStats = (userName) => {
    const history = getUserHistory(userName);
    const ranks = history.map((h) => h.rank);
    const avgRank = (ranks.reduce((a, b) => a + b, 0) / ranks.length).toFixed(1);
    const bestRank = Math.min(...ranks);
    const worstRank = Math.max(...ranks);
    const currentRank = ranks[ranks.length - 1];
    const previousRank = ranks[ranks.length - 2];
    const trend = currentRank < previousRank ? 'up' : currentRank > previousRank ? 'down' : 'same';

    return { avgRank, bestRank, worstRank, currentRank, trend };
  };

  // Mini chart component
  const MiniChart = ({ data, height = 40 }) => {
    const maxRank = 5;
    const width = 100;
    const points = data
      .map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = ((d.rank - 1) / (maxRank - 1)) * height;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-10 overflow-visible">
        <polyline
          points={points}
          fill="none"
          stroke="url(#chartGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        {/* Current position dot */}
        <circle
          cx={width}
          cy={((data[data.length - 1].rank - 1) / (maxRank - 1)) * height}
          r="4"
          fill="#f59e0b"
        />
      </svg>
    );
  };

  // Full chart for selected user
  const FullChart = ({ userName }) => {
    const history = getUserHistory(userName);
    const maxRank = 5;
    const height = 120;
    const width = 280;
    const padding = 30;

    return (
      <div className="mt-4">
        <svg viewBox={`0 0 ${width + padding * 2} ${height + 40}`} className="w-full">
          {/* Y-axis labels */}
          {[1, 2, 3, 4, 5].map((rank) => (
            <text
              key={rank}
              x={padding - 8}
              y={((rank - 1) / (maxRank - 1)) * height + 15}
              className="fill-zinc-500 text-[10px]"
              textAnchor="end"
            >
              #{rank}
            </text>
          ))}

          {/* Grid lines */}
          {[1, 2, 3, 4, 5].map((rank) => (
            <line
              key={rank}
              x1={padding}
              y1={((rank - 1) / (maxRank - 1)) * height + 10}
              x2={width + padding}
              y2={((rank - 1) / (maxRank - 1)) * height + 10}
              stroke="#27272a"
              strokeDasharray="2,2"
            />
          ))}

          {/* Data line */}
          <polyline
            points={history
              .map((d, i) => {
                const x = padding + (i / (history.length - 1)) * width;
                const y = ((d.rank - 1) / (maxRank - 1)) * height + 10;
                return `${x},${y}`;
              })
              .join(' ')}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {history.map((d, i) => {
            const x = padding + (i / (history.length - 1)) * width;
            const y = ((d.rank - 1) / (maxRank - 1)) * height + 10;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#18181b"
                stroke="#f59e0b"
                strokeWidth="2"
              />
            );
          })}

          {/* X-axis labels (every 3 weeks) */}
          {history
            .filter((_, i) => i % 3 === 0 || i === history.length - 1)
            .map((d, i, arr) => {
              const originalIndex = d.week - 1;
              const x = padding + (originalIndex / (history.length - 1)) * width;
              return (
                <text
                  key={i}
                  x={x}
                  y={height + 30}
                  className="fill-zinc-500 text-[9px]"
                  textAnchor="middle"
                >
                  {d.date}
                </text>
              );
            })}
        </svg>
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="relative px-4 py-6">
          <button
            onClick={() => navigate(isDemo ? '/demo' : '/rankings')}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeftIcon size={20} />
            <span>Back to Rankings</span>
          </button>

          <h1 className="text-3xl font-black tracking-tight">Rankings Over Time</h1>
          <p className="text-zinc-500 text-sm mt-1">12-week ranking history for your group</p>
        </div>
      </header>

      {/* User Cards */}
      <div className="p-4 space-y-3">
        {users.map((user) => {
          const history = getUserHistory(user.name);
          const stats = getUserStats(user.name);
          const isExpanded = selectedUser === user.name;

          return (
            <Card
              key={user.name}
              hover
              onClick={() => setSelectedUser(isExpanded ? null : user.name)}
              className={`p-4 transition-all ${isExpanded ? 'ring-1 ring-amber-500/30' : ''}`}
            >
              <div className="flex items-center gap-4">
                <Avatar initials={user.avatar} size="md" isCurrentUser={user.isCurrentUser} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-semibold ${user.isCurrentUser ? 'text-amber-500' : 'text-white'}`}
                    >
                      {user.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-white">#{stats.currentRank}</span>
                      {stats.trend === 'up' && <span className="text-emerald-400 text-sm">↑</span>}
                      {stats.trend === 'down' && <span className="text-red-400 text-sm">↓</span>}
                    </div>
                  </div>

                  <MiniChart data={history} />

                  <div className="flex items-center gap-4 mt-2 text-xs text-zinc-500">
                    <span>
                      Avg: <span className="text-zinc-300">#{stats.avgRank}</span>
                    </span>
                    <span>
                      Best: <span className="text-emerald-400">#{stats.bestRank}</span>
                    </span>
                    <span>
                      Worst: <span className="text-red-400">#{stats.worstRank}</span>
                    </span>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-white/5 mt-4 pt-4">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                    Full History
                  </div>
                  <FullChart userName={user.name} />

                  {/* Week by week breakdown */}
                  <div className="mt-4 grid grid-cols-6 gap-1">
                    {history.map((h) => (
                      <div key={h.week} className="text-center">
                        <div className="text-[9px] text-zinc-600">W{h.week}</div>
                        <div
                          className={`text-xs font-bold ${
                            h.rank === 1
                              ? 'text-amber-500'
                              : h.rank <= 2
                              ? 'text-emerald-400'
                              : h.rank >= 4
                              ? 'text-red-400'
                              : 'text-zinc-300'
                          }`}
                        >
                          #{h.rank}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Bottom action */}
      <div className="px-4 pt-4 space-y-3">
        <Button variant="secondary" fullWidth onClick={() => navigate(isDemo ? '/demo/my-trends' : '/my-trends')}>
          View My Personal Trends →
        </Button>
        {isDemo && (
          <Button fullWidth onClick={() => navigate('/signup')}>
            Get Started
          </Button>
        )}
      </div>
    </div>
  );
};

export default Trends;
