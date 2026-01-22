import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui';
import { PillarIcon, ArrowLeftIcon, ChevronDownIcon } from '../components/icons/PillarIcons';
import { scienceContent } from '../data/scienceContent';
import { useApp } from '../context/AppContext';

const Science = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useApp();
  const [expandedPillar, setExpandedPillar] = useState(null);

  const toggleExpand = (key) => {
    setExpandedPillar(expandedPillar === key ? null : key);
  };

  const pillars = ['movement', 'sleep', 'diet', 'supplements', 'alcohol', 'social', 'logging'];

  const handleBack = () => {
    // Go back to appropriate page based on auth status
    navigate(isAuthenticated ? '/rankings' : '/demo');
  };

  return (
    <div className="min-h-screen pb-8">
      <nav className="border-b border-white/5 px-4 py-3 sticky top-0 bg-dark-950/80 backdrop-blur-lg z-10">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Back
        </button>
      </nav>

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-2">The Science</h1>
        <p className="text-zinc-500 text-sm mb-6">Evidence-based longevity, simplified.</p>

        {/* Overview */}
        <Card className="relative overflow-hidden p-5 mb-6">
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-[80px]" />

          <div className="relative">
            <h2 className="text-lg font-bold text-gradient-amber mb-3">
              {scienceContent.overview.title}
            </h2>
            <p className="text-zinc-300 text-sm leading-relaxed">
              {scienceContent.overview.summary}
            </p>
          </div>
        </Card>

        {/* Pillars */}
        <div className="space-y-4">
          {pillars.map((key) => {
            const content = scienceContent[key];
            const isExpanded = expandedPillar === key;

            return (
              <Card key={key} className="overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    {content.icon && (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10">
                        <PillarIcon type={content.icon} size={20} />
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-white">{content.title}</h3>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed">{content.summary}</p>

                  {content.expanded && (
                    <button
                      onClick={() => toggleExpand(key)}
                      className="mt-4 text-amber-500 text-sm font-medium flex items-center gap-1 hover:text-amber-400 transition-colors"
                    >
                      {isExpanded ? 'Show less' : 'Learn more'}
                      <ChevronDownIcon
                        size={16}
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}
                </div>

                {isExpanded && content.expanded && (
                  <div className="px-4 pb-4 border-t border-white/5 animate-slide-up">
                    <div className="pt-4 text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                      {content.expanded}
                    </div>
                    {content.sources && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <div className="text-[10px] text-zinc-600 uppercase tracking-wider mb-2">
                          Sources
                        </div>
                        <div className="text-xs text-zinc-500">{content.sources.join(' • ')}</div>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-center text-xs text-zinc-600">
            We do not collect your health data. We are focused on building the habits that support
            longevity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Science;
