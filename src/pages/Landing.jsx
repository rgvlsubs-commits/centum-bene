import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { PillarIcon, ScienceIcon } from '../components/icons/PillarIcons';

const Landing = () => {
  const navigate = useNavigate();

  const pillars = [
    { key: 'movement', label: 'Movement', desc: 'Variety over volume. Move often, move different.' },
    { key: 'sleep', label: 'Sleep', desc: 'Consistency beats duration. Same time, every night.' },
    { key: 'diet', label: 'Diet', desc: 'Mediterranean simplicity. Plants first, processed never.' },
    { key: 'supplements', label: 'Supplements', desc: 'Skip the fads. Stick to what\'s proven.' },
    { key: 'alcohol', label: 'Alcohol', desc: 'Less is more. Zero is best.' },
  ];

  const steps = [
    { num: '1', title: '60-second daily check-in', desc: '10 quick questions about yesterday' },
    { num: '2', title: 'Compete with friends', desc: 'Weekly rankings, streaks, and bragging rights' },
    { num: '3', title: 'Track trends, not just data', desc: 'See what actually moves the needle' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="pt-12 pb-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-gradient-amber mb-3">
            Centum Bene
          </h1>
          <p className="text-zinc-300 text-lg sm:text-xl font-medium max-w-md mx-auto leading-relaxed px-4">
            Work Smart. Live Long. Together.
          </p>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="pb-8">
        <Card className="p-5 sm:p-6">
          <p className="text-zinc-400 mb-4 leading-relaxed text-sm sm:text-base">
            Apple Watches, Garmins, Oura rings, Whoop bands — great at collecting data,
            but the science says you don't need 50 metrics to live longer. Wearables have
            also become walled gardens, enabling personalization at the cost of community.
            And research shows that <span className="text-zinc-200">active reflection beats passive tracking</span> for
            lasting behavior change.
          </p>
          <p className="text-zinc-200 font-medium">
            To live long well, you need to develop <span className="text-gradient-amber font-bold">5 simple habits</span>,
            done consistently, with people who hold you accountable.
          </p>
        </Card>
      </div>

      {/* Pillars + How It Works - Responsive Grid */}
      <div className="pb-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* The Five Pillars */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-4">
              The Five Pillars
            </h3>
            <div className="space-y-2">
              {pillars.map((pillar) => (
                <Card key={pillar.key} className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10 flex-shrink-0">
                      <PillarIcon type={pillar.key} size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-white text-sm sm:text-base">{pillar.label}</div>
                      <div className="text-xs sm:text-sm text-zinc-500 leading-snug">{pillar.desc}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-4 mt-6 lg:mt-0">
              How It Works
            </h3>
            <div className="space-y-4">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dark-700 to-dark-800 border border-white/10 flex items-center justify-center text-sm font-bold text-amber-500 shadow-lg flex-shrink-0">
                    {step.num}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="font-medium text-white">{step.title}</div>
                    <div className="text-sm text-zinc-500">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Science Preview Card */}
            <Card
              hover
              onClick={() => navigate('/science')}
              className="p-4 mt-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <ScienceIcon size={20} />
                  </div>
                  <div>
                    <span className="font-medium text-white">The Science</span>
                    <div className="text-xs text-zinc-500">Evidence behind each pillar</div>
                  </div>
                </div>
                <span className="text-zinc-600">→</span>
              </div>
            </Card>

            {/* Quote */}
            <div className="relative overflow-hidden rounded-xl p-4 mt-3 bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-transparent border border-amber-500/20">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/20 rounded-full blur-[40px]" />
              <div className="relative">
                <div className="text-2xl text-amber-400 leading-none">"</div>
                <blockquote className="text-zinc-200 italic text-sm leading-relaxed mt-1">
                  The largest study of centenarians found that genetics account for only 20-30%
                  of longevity. The rest comes down to lifestyle factors.
                </blockquote>
                <div className="text-xs text-amber-500/70 mt-2 font-medium">
                  — New England Centenarian Study
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="pb-6 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <Button
            variant="secondary"
            fullWidth
            onClick={() => navigate('/demo')}
          >
            Explore the Platform
          </Button>
          <Button
            fullWidth
            onClick={() => navigate('/signup')}
          >
            Get Started
          </Button>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="w-full text-zinc-500 hover:text-white font-medium py-3 transition-colors text-sm"
        >
          I have an account
        </button>
      </div>

      {/* Disclaimer */}
      <div className="pb-12">
        <p className="text-center text-xs text-zinc-600">
          We don't collect your health data. Just the habits that matter.
        </p>
      </div>
    </div>
  );
};

export default Landing;
