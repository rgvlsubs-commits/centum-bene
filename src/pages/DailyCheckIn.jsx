import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ArrowLeftIcon, CheckIcon } from '../components/icons/PillarIcons';
import { ACTIVITIES, DURATIONS, INTENSITIES } from '../data/mockData';

const DailyCheckIn = ({ isDemo = false }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [showDemoComplete, setShowDemoComplete] = useState(false);
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [activityDetails, setActivityDetails] = useState({});
  const [currentDetailIndex, setCurrentDetailIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [otherText, setOtherText] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);

  const totalSteps = 10;
  const currentActivity = selectedActivities[currentDetailIndex];

  const currentPhase = step === 0 ? 'activities' : step === 1 ? 'details' : 'questions';
  const progress =
    currentPhase === 'details'
      ? ((1 + (currentDetailIndex + 1) / Math.max(selectedActivities.length, 1)) / totalSteps) * 100
      : ((step + 1) / totalSteps) * 100;

  const toggleActivity = (activity) => {
    setSelectedActivities((prev) =>
      prev.find((a) => a.id === activity.id)
        ? prev.filter((a) => a.id !== activity.id)
        : [...prev, activity]
    );
  };

  const addOtherActivity = () => {
    if (otherText.trim()) {
      const newActivity = {
        id: `other_${Date.now()}`,
        name: otherText.trim(),
        isOther: true,
        hasIntensity: true,
      };
      setSelectedActivities((prev) => [...prev, newActivity]);
      setOtherText('');
      setShowOtherInput(false);
    }
  };

  const goBack = () => {
    if (currentPhase === 'details') {
      if (currentDetailIndex > 0) {
        setCurrentDetailIndex(currentDetailIndex - 1);
      } else {
        setStep(0);
      }
    } else if (step === 2 && selectedActivities.length === 0) {
      setStep(0);
    } else if (step > 0) {
      setStep(step - 1);
    } else {
      navigate(isDemo ? '/demo' : '/rankings');
    }
  };

  const handleComplete = () => {
    if (isDemo) {
      setShowDemoComplete(true);
    } else {
      // TODO: Save check-in data
      navigate('/rankings');
    }
  };

  // Demo completion screen
  if (showDemoComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col justify-center items-center px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
            <CheckIcon size={40} className="text-black" />
          </div>
          <h1 className="text-3xl font-black mb-2">Check-In Complete!</h1>
          <p className="text-zinc-400 mb-2">That's how easy it is.</p>
          <p className="text-zinc-500 text-sm mb-8 max-w-sm">
            60 seconds of daily reflection. Research shows this active logging approach
            leads to <span className="text-amber-500 font-medium">30% better outcomes</span> than
            passive wearable tracking alone.
          </p>
          <div className="w-full max-w-xs space-y-3">
            <Button fullWidth onClick={() => navigate('/signup')}>
              Get Started
            </Button>
            <Button variant="secondary" fullWidth onClick={() => navigate('/demo')}>
              Back to Demo
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const SimpleQuestion = ({ pillar, question, subtitle, options, onSelect }) => (
    <div className="min-h-screen flex flex-col">
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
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
          {step}/{totalSteps}
        </span>
      </nav>
      <div className="flex-1 flex flex-col justify-center px-4 pb-10">
        <div className="max-w-md mx-auto w-full">
          <div className="text-amber-500 text-xs font-bold tracking-widest mb-2">{pillar}</div>
          <h2 className="text-2xl font-bold mb-2">{question}</h2>
          {subtitle && <p className="text-zinc-500 text-sm mb-6">{subtitle}</p>}
          <div
            className={`grid gap-3 ${options.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}
          >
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
        </div>
      </div>
    </div>
  );

  // Activity Selection (Step 0)
  if (step === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <nav className="px-4 py-3 flex justify-between items-center border-b border-white/5">
          <button
            onClick={() => navigate(isDemo ? '/demo' : '/rankings')}
            className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
          >
            <ArrowLeftIcon size={16} />
            Exit
          </button>
          <span className="text-zinc-600 text-sm font-mono">1/{totalSteps}</span>
        </nav>
        <div className="flex-1 overflow-y-auto pb-32">
          <div className="p-4">
            <div className="text-amber-500 text-xs font-bold tracking-widest mb-2">MOVEMENT</div>
            <h2 className="text-2xl font-bold mb-6">What did you do yesterday?</h2>
            <div className="space-y-2">
              {ACTIVITIES.map((activity) => (
                <Card
                  key={activity.id}
                  hover
                  onClick={() => toggleActivity(activity)}
                  className={`p-4 ${
                    selectedActivities.find((a) => a.id === activity.id)
                      ? 'ring-2 ring-amber-500 bg-amber-500/10'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-white">{activity.name}</div>
                      {activity.note && (
                        <div className="text-xs text-zinc-500">{activity.note}</div>
                      )}
                    </div>
                    {selectedActivities.find((a) => a.id === activity.id) && (
                      <CheckIcon size={20} className="text-amber-500" />
                    )}
                  </div>
                </Card>
              ))}

              {selectedActivities
                .filter((a) => a.isOther)
                .map((activity) => (
                  <Card
                    key={activity.id}
                    onClick={() => toggleActivity(activity)}
                    className="p-4 ring-2 ring-amber-500 bg-amber-500/10"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white">{activity.name}</div>
                        <div className="text-xs text-zinc-500">Scored by intensity & time</div>
                      </div>
                      <CheckIcon size={20} className="text-amber-500" />
                    </div>
                  </Card>
                ))}

              {!showOtherInput ? (
                <button
                  onClick={() => setShowOtherInput(true)}
                  className="w-full p-4 rounded-xl border border-dashed border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  + Other{' '}
                  <span className="text-xs ml-2 text-zinc-600">(scored by intensity & time)</span>
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={otherText}
                    onChange={(e) => setOtherText(e.target.value)}
                    placeholder="Activity name"
                    autoFocus
                    className="input-field flex-1"
                    onKeyDown={(e) => e.key === 'Enter' && addOtherActivity()}
                  />
                  <Button onClick={addOtherActivity}>Add</Button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-dark-950 via-dark-950 to-transparent pt-8">
          {selectedActivities.length > 0 && (
            <div className="text-sm text-zinc-400 mb-3">
              {selectedActivities.length} selected:{' '}
              {selectedActivities.map((a) => a.name).join(', ')}
            </div>
          )}
          <Button
            fullWidth
            onClick={() => (selectedActivities.length > 0 ? setStep(1) : setStep(2))}
          >
            {selectedActivities.length > 0 ? 'Continue' : 'No activity yesterday'}
          </Button>
        </div>
      </div>
    );
  }

  // Activity Details (Step 1)
  if (step === 1 && currentActivity) {
    const detail = activityDetails[currentActivity.id] || {};
    const showIntensity = detail.duration && currentActivity.hasIntensity;

    return (
      <div className="min-h-screen flex flex-col">
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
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
            Activity {currentDetailIndex + 1}/{selectedActivities.length}
          </span>
        </nav>
        <div className="flex-1 flex flex-col justify-center px-4 pb-10">
          <div className="max-w-md mx-auto w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-dark-800 rounded-full mb-6 border border-white/10">
              <span className="w-5 h-5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-xs text-black font-bold">
                {currentDetailIndex + 1}
              </span>
              <span className="text-white font-medium">{currentActivity.name}</span>
            </div>

            {!showIntensity ? (
              <>
                <div className="text-amber-500 text-xs font-bold tracking-widest mb-2">
                  DURATION
                </div>
                <h2 className="text-2xl font-bold mb-8">How long?</h2>
                <div className="space-y-3">
                  {DURATIONS.map((dur) => (
                    <Card
                      key={dur}
                      hover
                      onClick={() => {
                        setActivityDetails((prev) => ({
                          ...prev,
                          [currentActivity.id]: { ...prev[currentActivity.id], duration: dur },
                        }));
                        if (!currentActivity.hasIntensity) {
                          if (currentDetailIndex < selectedActivities.length - 1) {
                            setCurrentDetailIndex(currentDetailIndex + 1);
                          } else {
                            setStep(2);
                          }
                        }
                      }}
                      className={`py-4 px-5 ${
                        detail.duration === dur
                          ? 'ring-2 ring-amber-500 bg-amber-500/10'
                          : ''
                      }`}
                    >
                      <span className="font-medium">{dur}</span>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="text-amber-500 text-xs font-bold tracking-widest mb-2">
                  INTENSITY
                </div>
                <h2 className="text-2xl font-bold mb-2">How hard?</h2>
                <p className="text-zinc-500 text-sm mb-8">
                  {detail.duration} of {currentActivity.name.toLowerCase()}
                </p>
                <div className="space-y-3">
                  {INTENSITIES.map((int) => (
                    <Card
                      key={int.id}
                      hover
                      onClick={() => {
                        setActivityDetails((prev) => ({
                          ...prev,
                          [currentActivity.id]: { ...prev[currentActivity.id], intensity: int.id },
                        }));
                        if (currentDetailIndex < selectedActivities.length - 1) {
                          setCurrentDetailIndex(currentDetailIndex + 1);
                        } else {
                          setStep(2);
                        }
                      }}
                      className="py-4 px-5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{int.label}</div>
                          <div className="text-xs text-zinc-500">{int.desc}</div>
                        </div>
                        {int.bonus && (
                          <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                            +Bonus
                          </span>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Questions 2-9
  if (step === 2) {
    return (
      <SimpleQuestion
        pillar="SLEEP"
        question="What time did you go to bed?"
        options={[
          { value: 'before_9', label: 'Before 9pm' },
          { value: '9_10', label: '9–10pm' },
          { value: '10_11', label: '10–11pm' },
          { value: '11_12', label: '11pm–12am' },
          { value: 'after_12', label: 'After midnight' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, bedtime: val }));
          setStep(3);
        }}
      />
    );
  }

  if (step === 3) {
    return (
      <SimpleQuestion
        pillar="SLEEP"
        question="What time did you wake up?"
        options={[
          { value: 'before_5', label: 'Before 5am' },
          { value: '5_6', label: '5–6am' },
          { value: '6_7', label: '6–7am' },
          { value: '7_8', label: '7–8am' },
          { value: 'after_8', label: 'After 8am' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, waketime: val }));
          setStep(4);
        }}
      />
    );
  }

  if (step === 4) {
    return (
      <SimpleQuestion
        pillar="SLEEP"
        question="Last meal more than 3 hours before bed?"
        subtitle="Late eating affects sleep quality"
        options={[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, mealTiming: val }));
          setStep(5);
        }}
      />
    );
  }

  if (step === 5) {
    return (
      <SimpleQuestion
        pillar="DIET"
        question="Meals with vegetables yesterday?"
        options={[
          { value: '0', label: '0' },
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3+', label: '3+' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, veggies: val }));
          setStep(6);
        }}
      />
    );
  }

  if (step === 6) {
    return (
      <SimpleQuestion
        pillar="DIET"
        question="Ultra-processed foods yesterday?"
        subtitle="Packaged snacks, fast food, sugary drinks"
        options={[
          { value: '0', label: '0' },
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3+', label: '3+' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, processed: val }));
          setStep(7);
        }}
      />
    );
  }

  if (step === 7) {
    return (
      <SimpleQuestion
        pillar="DIET"
        question="Main protein source yesterday?"
        options={[
          { value: 'fish', label: 'Fish / Seafood' },
          { value: 'legumes', label: 'Legumes / Beans' },
          { value: 'eggs', label: 'Eggs' },
          { value: 'poultry', label: 'Poultry' },
          { value: 'red_meat', label: 'Red Meat' },
          { value: 'none', label: 'None / Other' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, protein: val }));
          setStep(8);
        }}
      />
    );
  }

  if (step === 8) {
    return (
      <SimpleQuestion
        pillar="SUPPLEMENTS"
        question="Took your supplements?"
        options={[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, supplements: val }));
          setStep(9);
        }}
      />
    );
  }

  if (step === 9) {
    return (
      <SimpleQuestion
        pillar="ALCOHOL"
        question="Drinks yesterday?"
        options={[
          { value: '0', label: '0' },
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4+', label: '4+' },
        ]}
        onSelect={(val) => {
          setAnswers((a) => ({ ...a, alcohol: val }));
          handleComplete();
        }}
      />
    );
  }

  return null;
};

export default DailyCheckIn;
