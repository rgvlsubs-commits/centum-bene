import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { ArrowLeftIcon } from '../components/icons/PillarIcons';
import { STRESS_SUGGESTIONS } from '../data/mockData';

const WeeklyCheckIn = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showStressSuggestions, setShowStressSuggestions] = useState(false);

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  const goBack = () => {
    if (showStressSuggestions) {
      setShowStressSuggestions(false);
    } else if (step > 0) {
      setStep(step - 1);
    } else {
      navigate('/rankings');
    }
  };

  const WeeklyQuestion = ({ pillar, question, subtitle, options, onSelect, optional, onSkip }) => (
    <div className="min-h-screen flex flex-col">
      <div className="h-1 bg-dark-800 overflow-hidden rounded-full">
        <div
          className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-sky-500 to-sky-400"
          style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(56, 189, 248, 0.5)' }}
        />
      </div>
      <nav className="px-4 py-3 flex justify-between items-center border-b border-white/5">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Back
        </button>
        <span className="text-zinc-600 text-sm font-mono">
          {step + 1}/{totalSteps}
        </span>
      </nav>
      <div className="flex-1 flex flex-col justify-center px-4 pb-10">
        <div className="max-w-md mx-auto w-full">
          <div className="text-sky-500 text-xs font-bold tracking-widest mb-2">{pillar}</div>
          <h2 className="text-2xl font-bold mb-2">{question}</h2>
          {subtitle && <p className="text-zinc-500 text-sm mb-6">{subtitle}</p>}
          <div className="space-y-3">
            {options.map((opt) => (
              <Card
                key={opt.value}
                hover
                onClick={() => onSelect(opt.value)}
                className="py-4 px-5 text-left"
              >
                <span className="font-medium">{opt.label}</span>
              </Card>
            ))}
          </div>
          {optional && (
            <button
              onClick={onSkip}
              className="w-full mt-4 py-3 text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
            >
              Skip this question
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (showStressSuggestions) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="h-1 bg-sky-500" />
        <nav className="px-4 py-3 flex justify-between items-center border-b border-white/5">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
          >
            <ArrowLeftIcon size={16} />
            Back
          </button>
          <span className="text-zinc-600 text-sm">Stress Support</span>
        </nav>
        <div className="flex-1 p-4">
          <div className="max-w-md mx-auto">
            <div className="text-sky-500 text-xs font-bold tracking-widest mb-2">
              HIGH STRESS DETECTED
            </div>
            <h2 className="text-2xl font-bold mb-2">Here are some things that help</h2>
            <p className="text-zinc-500 text-sm mb-6">
              Chronic stress accelerates biological aging. Small actions can break the cycle.
            </p>
            <div className="space-y-3 mb-8">
              {STRESS_SUGGESTIONS.map((s, i) => (
                <Card key={i} className="p-4">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{s.icon}</span>
                    <div>
                      <div className="font-medium text-white">{s.title}</div>
                      <div className="text-sm text-zinc-500">{s.desc}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <button
              onClick={() => navigate('/rankings')}
              className="w-full py-4 rounded-lg font-bold bg-gradient-to-br from-sky-500 to-sky-600 text-black transition-all duration-200 hover:from-sky-400 hover:to-sky-500 shadow-lg shadow-sky-500/20"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 0) {
    return (
      <WeeklyQuestion
        pillar="SOCIAL CONNECTION"
        question="Meaningful in-person time this week?"
        subtitle="With friends, family, or community"
        options={[
          { value: '0', label: 'None' },
          { value: '1-2', label: '1-2 times' },
          { value: '3-4', label: '3-4 times' },
          { value: '5+', label: '5 or more times' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, social: val }));
          setStep(1);
        }}
      />
    );
  }

  if (step === 1) {
    return (
      <WeeklyQuestion
        pillar="NATURE"
        question="Time spent outdoors in nature?"
        subtitle="Parks, trails, garden, beach, etc."
        options={[
          { value: 'none', label: 'None' },
          { value: '<1hr', label: 'Under 1 hour' },
          { value: '1-2hr', label: '1-2 hours' },
          { value: '3+hr', label: '3+ hours' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, nature: val }));
          setStep(2);
        }}
      />
    );
  }

  if (step === 2) {
    return (
      <WeeklyQuestion
        pillar="SCREEN TIME"
        question="Daily recreational screen time?"
        subtitle="Phone, TV, social media (not work)"
        optional
        onSkip={() => setStep(3)}
        options={[
          { value: '<1hr', label: 'Under 1 hour' },
          { value: '1-2hr', label: '1-2 hours' },
          { value: '3-4hr', label: '3-4 hours' },
          { value: '5+hr', label: '5+ hours' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, screenTime: val }));
          setStep(3);
        }}
      />
    );
  }

  if (step === 3) {
    return (
      <WeeklyQuestion
        pillar="STRESS"
        question="How would you rate your stress this week?"
        options={[
          { value: 'low', label: 'Low — Feeling balanced' },
          { value: 'moderate', label: 'Moderate — Some pressure' },
          { value: 'high', label: 'High — Struggling to cope' },
          { value: 'very_high', label: 'Very High — Overwhelmed' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, stress: val }));
          if (val === 'high' || val === 'very_high') {
            setShowStressSuggestions(true);
          } else {
            // TODO: Save weekly check-in data
            navigate('/rankings');
          }
        }}
      />
    );
  }

  return null;
};

export default WeeklyCheckIn;
