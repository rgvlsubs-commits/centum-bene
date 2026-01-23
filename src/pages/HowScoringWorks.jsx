import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui';
import { ArrowLeftIcon, PillarIcon } from '../components/icons/PillarIcons';

const HowScoringWorks = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20">
      <nav className="border-b border-white/5 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Back
        </button>
      </nav>

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-2">How Scoring Works</h1>
        <p className="text-zinc-500 text-sm mb-6">
          Simple metrics, grounded in longevity research
        </p>

        {/* Overview */}
        <Card className="p-5 mb-6" glow>
          <h2 className="text-lg font-bold text-amber-500 mb-3">The Philosophy</h2>
          <p className="text-zinc-300 text-sm leading-relaxed mb-4">
            We don't track heart rate variability, sleep stages, or VO2 max. Why? Because research
            on "super agers"—people who reach 80+ without chronic disease—shows that <span className="text-white font-medium">simple,
            consistent habits</span> matter far more than optimizing complex biomarkers.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Your score reflects how well you're building the five habits most strongly associated
            with healthy longevity. No wearable required.
          </p>
        </Card>

        {/* Two Score Types */}
        <div className="mb-6">
          <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            Two Rankings
          </h3>
          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold text-sm shrink-0">
                  PWR
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Power Ranking</div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Your rolling 12-week average. This rewards <span className="text-zinc-300">consistency over time</span>—the
                    single most important factor in longevity. A consistency bonus (up to ±5%) adjusts
                    your score based on week-to-week variance.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-500 font-bold text-sm shrink-0">
                  WK
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Weekly Score</div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    How you did this week alone. Great for tracking immediate progress and
                    friendly weekly competition.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Pillar Scoring */}
        <div className="mb-6">
          <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            The Five Pillars
          </h3>
          <p className="text-zinc-400 text-sm mb-4">
            Each pillar is scored 0-100, then combined into your overall score. Here's what drives each one:
          </p>

          <div className="space-y-3">
            {/* Movement */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <PillarIcon type="movement" size={14} />
                </div>
                <span className="font-semibold text-white">Movement</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                We reward <span className="text-zinc-300">variety over volume</span>. A 2025 BMJ study found that
                engaging in multiple activity types reduced mortality by 19%—even at the same total duration.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <div>• <span className="text-zinc-400">Activity variety</span> — more types = higher score</div>
                <div>• <span className="text-zinc-400">Duration</span> — moderate baseline, not maximized</div>
                <div>• <span className="text-zinc-400">Intensity bonus</span> — vigorous activity adds extra points</div>
              </div>
            </Card>

            {/* Sleep */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-sky-500/10 flex items-center justify-center text-sky-400">
                  <PillarIcon type="sleep" size={14} />
                </div>
                <span className="font-semibold text-white">Sleep</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                <span className="text-zinc-300">Consistency beats any "optimal" bedtime</span>. A 2024 study of 60,000 people found
                irregular sleep patterns increased mortality more than short sleep alone. Someone who consistently sleeps
                midnight-8am is healthier than an erratic 10pm sleeper.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <div>• <span className="text-zinc-400">You set your targets</span> — bedtime and wake time that work for you</div>
                <div>• <span className="text-zinc-400">We score deviation</span> — how close you hit your targets each night</div>
                <div>• <span className="text-zinc-400">Within 30 min</span> — full points</div>
                <div>• <span className="text-zinc-400">1-2 hours off</span> — moderate deduction</div>
                <div>• <span className="text-zinc-400">Meal timing</span> — eating 3+ hours before bed still matters</div>
              </div>
            </Card>

            {/* Diet */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-lime-500/10 flex items-center justify-center text-lime-400">
                  <PillarIcon type="diet" size={14} />
                </div>
                <span className="font-semibold text-white">Diet</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                Simple self-assessment based on <span className="text-zinc-300">whole foods, home cooking, and low carb/sugar</span>.
                We don't count calories or macros—just your honest reflection on how you ate.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <div>• <span className="text-zinc-400">Clean eating</span> — whole foods, home-cooked, low carb/sugar</div>
                <div>• <span className="text-zinc-400">Mostly good</span> — generally healthy with some indulgences</div>
                <div>• <span className="text-zinc-400">Mixed / Mostly convenient</span> — fast food, packaged, high carb/sugar</div>
                <div>• <span className="text-zinc-400">Protein quality</span> — fish & legumes score higher than red meat</div>
              </div>
            </Card>

            {/* Supplements */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <PillarIcon type="supplements" size={14} />
                </div>
                <span className="font-semibold text-white">Supplements</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                <span className="text-zinc-300">Consistency with basics</span> beats sporadic use of exotic compounds.
                We track adherence, not optimization.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <div>• <span className="text-zinc-400">Daily adherence</span> — did you take them?</div>
                <div>• Simple yes/no—we're not tracking what you take</div>
              </div>
            </Card>

            {/* Alcohol */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-rose-500/10 flex items-center justify-center text-rose-400">
                  <PillarIcon type="alcohol" size={14} />
                </div>
                <span className="font-semibold text-white">Alcohol</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                The science is clear: <span className="text-zinc-300">less is better, zero is best</span>. The "moderate
                drinking is healthy" myth has been thoroughly debunked.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <div>• <span className="text-zinc-400">0 drinks</span> — full points</div>
                <div>• <span className="text-zinc-400">1-2 drinks</span> — moderate deduction</div>
                <div>• <span className="text-zinc-400">3+ drinks</span> — larger deduction</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Weekly Factors */}
        <div className="mb-6">
          <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            Weekly Lifestyle Factors
          </h3>
          <p className="text-zinc-400 text-sm mb-4">
            Once per week, you'll log these additional factors that research shows impact longevity:
          </p>
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-zinc-300 font-medium mb-1">Social Connection</div>
                <p className="text-zinc-500 text-xs">In-person time with friends/family</p>
              </div>
              <div>
                <div className="text-zinc-300 font-medium mb-1">Time in Nature</div>
                <p className="text-zinc-500 text-xs">Parks, trails, outdoors</p>
              </div>
              <div>
                <div className="text-zinc-300 font-medium mb-1">Screen Time</div>
                <p className="text-zinc-500 text-xs">Recreational, not work</p>
              </div>
              <div>
                <div className="text-zinc-300 font-medium mb-1">Stress Level</div>
                <p className="text-zinc-500 text-xs">Self-reported weekly stress</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Grade Scale */}
        <div>
          <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            Grade Scale
          </h3>
          <Card className="p-4">
            <div className="grid grid-cols-5 gap-2 text-center text-sm">
              <div>
                <div className="text-emerald-400 font-bold text-lg">A</div>
                <div className="text-zinc-500 text-xs">90-100</div>
              </div>
              <div>
                <div className="text-sky-400 font-bold text-lg">B</div>
                <div className="text-zinc-500 text-xs">80-89</div>
              </div>
              <div>
                <div className="text-amber-400 font-bold text-lg">C</div>
                <div className="text-zinc-500 text-xs">70-79</div>
              </div>
              <div>
                <div className="text-orange-400 font-bold text-lg">D</div>
                <div className="text-zinc-500 text-xs">60-69</div>
              </div>
              <div>
                <div className="text-red-400 font-bold text-lg">F</div>
                <div className="text-zinc-500 text-xs">&lt;60</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom note */}
        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-center text-xs text-zinc-600">
            Our scoring is designed to reward sustainable habits, not perfection.
            Small, consistent improvements beat occasional heroics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowScoringWorks;
