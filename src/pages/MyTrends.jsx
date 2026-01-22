import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { PillarIcon, ArrowLeftIcon } from '../components/icons/PillarIcons';
import { myTrendData, PILLAR_ORDER } from '../data/mockData';

const MyTrends = ({ isDemo = false }) => {
  const navigate = useNavigate();
  const [selectedPillar, setSelectedPillar] = useState('overall');

  const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];

  // Line chart component
  const LineChart = ({ data, color = '#f59e0b', height = 100 }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 280;
    const padding = 30;

    return (
      <svg viewBox={`0 0 ${width + padding * 2} ${height + 30}`} className="w-full">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((val) => {
          const y = height - (val / 100) * height + 10;
          return (
            <g key={val}>
              <line
                x1={padding}
                y1={y}
                x2={width + padding}
                y2={y}
                stroke="#27272a"
                strokeDasharray="2,2"
              />
              <text x={padding - 8} y={y + 3} className="fill-zinc-600 text-[9px]" textAnchor="end">
                {val}
              </text>
            </g>
          );
        })}

        {/* Data area fill */}
        <path
          d={`M ${padding} ${height + 10} ${data
            .map((d, i) => {
              const x = padding + (i / (data.length - 1)) * width;
              const y = height - ((d - min) / range) * height * 0.8 + 10;
              return `L ${x} ${y}`;
            })
            .join(' ')} L ${padding + width} ${height + 10} Z`}
          fill={`${color}10`}
        />

        {/* Data line */}
        <polyline
          points={data
            .map((d, i) => {
              const x = padding + (i / (data.length - 1)) * width;
              const y = height - ((d - min) / range) * height * 0.8 + 10;
              return `${x},${y}`;
            })
            .join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((d, i) => {
          const x = padding + (i / (data.length - 1)) * width;
          const y = height - ((d - min) / range) * height * 0.8 + 10;
          return <circle key={i} cx={x} cy={y} r="3" fill="#18181b" stroke={color} strokeWidth="2" />;
        })}

        {/* X-axis labels */}
        {weeks.filter((_, i) => i % 3 === 0 || i === 11).map((w, idx) => {
          const i = idx * 3;
          const actualI = i > 11 ? 11 : i;
          const x = padding + (actualI / 11) * width;
          return (
            <text key={w} x={x} y={height + 25} className="fill-zinc-500 text-[9px]" textAnchor="middle">
              {w}
            </text>
          );
        })}
      </svg>
    );
  };

  const getChartData = () => {
    if (selectedPillar === 'overall') return myTrendData.weeklyScores;
    if (selectedPillar === 'lifestyle') return myTrendData.lifestyle.scores;
    return myTrendData[selectedPillar].weekly;
  };

  const getChartColor = () => {
    const colors = {
      overall: '#f59e0b',
      movement: '#22c55e',
      sleep: '#8b5cf6',
      diet: '#f97316',
      supplements: '#06b6d4',
      alcohol: '#ec4899',
      lifestyle: '#3b82f6',
    };
    return colors[selectedPillar];
  };

  const getCurrentScore = () => {
    const data = getChartData();
    return data[data.length - 1];
  };

  const getAverageScore = () => {
    const data = getChartData();
    return Math.round(data.reduce((a, b) => a + b, 0) / data.length);
  };

  const getTrend = () => {
    const data = getChartData();
    const recent = data.slice(-4);
    const older = data.slice(-8, -4);
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    return recentAvg > olderAvg ? 'up' : recentAvg < olderAvg ? 'down' : 'stable';
  };

  const pillarOptions = [
    { id: 'overall', label: 'Overall', icon: null },
    ...PILLAR_ORDER.map((p) => ({ id: p, label: p.charAt(0).toUpperCase() + p.slice(1), icon: p })),
    { id: 'lifestyle', label: 'Lifestyle', icon: null },
  ];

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

          <h1 className="text-3xl font-black tracking-tight">My Trends</h1>
          <p className="text-zinc-500 text-sm mt-1">Your 12-week performance history</p>
        </div>
      </header>

      {/* Pillar Selector */}
      <div className="px-4 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {pillarOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedPillar(option.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedPillar === option.id
                  ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black'
                  : 'bg-dark-800 text-zinc-400 hover:text-white border border-white/5'
              }`}
            >
              {option.icon && <PillarIcon type={option.icon} size={14} />}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart */}
      <div className="px-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider">
                {selectedPillar === 'overall' ? 'Overall Score' : `${selectedPillar} Score`}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black" style={{ color: getChartColor() }}>
                  {getCurrentScore()}
                </span>
                <span className="text-zinc-500 text-sm">/ 100</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-zinc-500">12-week avg</div>
              <div className="text-xl font-bold text-zinc-300">{getAverageScore()}</div>
              <div
                className={`text-xs font-medium ${
                  getTrend() === 'up'
                    ? 'text-emerald-400'
                    : getTrend() === 'down'
                    ? 'text-red-400'
                    : 'text-zinc-400'
                }`}
              >
                {getTrend() === 'up' ? '↑ Improving' : getTrend() === 'down' ? '↓ Declining' : '→ Stable'}
              </div>
            </div>
          </div>

          <LineChart data={getChartData()} color={getChartColor()} />
        </Card>
      </div>

      {/* Pillar-specific insights */}
      {selectedPillar === 'overall' && (
        <div className="px-4 mt-4 space-y-3">
          <div className="text-xs text-zinc-500 uppercase tracking-wider">Pillar Breakdown</div>
          {PILLAR_ORDER.map((pillar) => {
            const data = myTrendData[pillar].weekly;
            const current = data[data.length - 1];
            const avg = Math.round(data.reduce((a, b) => a + b, 0) / data.length);

            return (
              <Card
                key={pillar}
                hover
                onClick={() => setSelectedPillar(pillar)}
                className="p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center">
                    <PillarIcon type={pillar} size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white capitalize">{pillar}</span>
                      <span className="text-lg font-bold text-white">{current}</span>
                    </div>
                    <div className="text-xs text-zinc-500">Avg: {avg}</div>
                  </div>
                  <span className="text-zinc-600">→</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {selectedPillar === 'movement' && (
        <div className="px-4 mt-4 space-y-3">
          <Card className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Activity Breakdown</div>
            <div className="space-y-2">
              {Object.entries(myTrendData.movement.activities).map(([activity, count]) => (
                <div key={activity} className="flex items-center justify-between">
                  <span className="text-zinc-300 capitalize">{activity}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-dark-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(count / 10) * 100}%` }}
                      />
                    </div>
                    <span className="text-zinc-400 text-sm w-8">{count}x</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-zinc-500">Avg Minutes/Week</div>
                <div className="text-2xl font-bold text-emerald-400">{myTrendData.movement.avgMinutes}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Variety Score</div>
                <div className="text-2xl font-bold text-emerald-400">{myTrendData.movement.varietyScore}</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedPillar === 'sleep' && (
        <div className="px-4 mt-4 space-y-3">
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-zinc-500">Avg Hours</div>
                <div className="text-2xl font-bold text-violet-400">{myTrendData.sleep.avgHours}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Avg Bedtime</div>
                <div className="text-2xl font-bold text-violet-400">{myTrendData.sleep.avgBedtime}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Consistency</div>
                <div className="text-2xl font-bold text-violet-400">{myTrendData.sleep.consistency}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">3hr Meal Timing</div>
                <div className="text-2xl font-bold text-violet-400">{myTrendData.sleep.mealTiming}</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedPillar === 'diet' && (
        <div className="px-4 mt-4 space-y-3">
          <Card className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Protein Sources</div>
            <div className="space-y-2">
              {Object.entries(myTrendData.diet.proteinBreakdown).map(([source, count]) => (
                <div key={source} className="flex items-center justify-between">
                  <span className="text-zinc-300 capitalize">{source.replace('_', ' ')}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-dark-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-500 rounded-full"
                        style={{ width: `${(count / 3) * 100}%` }}
                      />
                    </div>
                    <span className="text-zinc-400 text-sm w-6">{count}x</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-zinc-500">Avg Veggie Servings</div>
                <div className="text-2xl font-bold text-orange-400">{myTrendData.diet.avgVeggies}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Avg Processed Foods</div>
                <div className="text-2xl font-bold text-orange-400">{myTrendData.diet.avgProcessed}</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedPillar === 'supplements' && (
        <div className="px-4 mt-4">
          <Card className="p-4">
            <div className="text-center">
              <div className="text-xs text-zinc-500 mb-2">Overall Adherence</div>
              <div className="text-5xl font-black text-cyan-400">{myTrendData.supplements.adherence}</div>
              <p className="text-zinc-500 text-sm mt-2">
                You're doing great with your supplement routine!
              </p>
            </div>
          </Card>
        </div>
      )}

      {selectedPillar === 'alcohol' && (
        <div className="px-4 mt-4 space-y-3">
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-zinc-500">Avg Drinks/Week</div>
                <div className="text-2xl font-bold text-pink-400">{myTrendData.alcohol.avgDrinks}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Avg Dry Days/Week</div>
                <div className="text-2xl font-bold text-pink-400">{myTrendData.alcohol.dryDays}</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedPillar === 'lifestyle' && (
        <div className="px-4 mt-4 space-y-3">
          <Card className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Weekly Patterns</div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-300">Social Interactions</span>
                  <span className="text-sky-400 font-medium">
                    {myTrendData.lifestyle.social[myTrendData.lifestyle.social.length - 1]}
                  </span>
                </div>
                <div className="text-xs text-zinc-500">Most common: 3-4 interactions</div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-300">Time in Nature</span>
                  <span className="text-emerald-400 font-medium">
                    {myTrendData.lifestyle.nature[myTrendData.lifestyle.nature.length - 1]}
                  </span>
                </div>
                <div className="text-xs text-zinc-500">Most common: 2-3 hours</div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-300">Stress Level</span>
                  <span className="text-emerald-400 font-medium capitalize">
                    {myTrendData.lifestyle.stress[myTrendData.lifestyle.stress.length - 1]}
                  </span>
                </div>
                <div className="text-xs text-zinc-500">Most common: Low stress</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Bottom navigation */}
      <div className="px-4 pt-6 space-y-2">
        <Button variant="secondary" fullWidth onClick={() => navigate(isDemo ? '/demo/trends' : '/trends')}>
          ← View Group Rankings Over Time
        </Button>
        <Button fullWidth onClick={() => navigate(isDemo ? '/signup' : '/daily-check-in')}>
          {isDemo ? 'Get Started' : "Log Today's Check-In"}
        </Button>
      </div>
    </div>
  );
};

export default MyTrends;
