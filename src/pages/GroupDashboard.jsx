import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { useApp } from '../context/AppContext';

const GroupDashboard = () => {
  const navigate = useNavigate();
  const { group, user, startTracking, logout } = useApp();
  const [selectedDate, setSelectedDate] = useState(getNextMonday());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [bedtimeTarget, setBedtimeTarget] = useState('10:30pm');
  const [wakeTarget, setWakeTarget] = useState('6:30am');

  const bedtimeOptions = [
    '9:00pm', '9:30pm', '10:00pm', '10:30pm', '11:00pm',
    '11:30pm', '12:00am', '12:30am', '1:00am'
  ];

  const wakeOptions = [
    '5:00am', '5:30am', '6:00am', '6:30am', '7:00am',
    '7:30am', '8:00am', '8:30am', '9:00am'
  ];

  // Calculate sleep duration from targets
  function calculateSleepDuration(bedtime, wake) {
    const bedHour = parseTime(bedtime);
    const wakeHour = parseTime(wake);
    let duration = wakeHour - bedHour;
    if (duration <= 0) duration += 24; // Handle crossing midnight
    const hours = Math.floor(duration);
    const mins = (duration - hours) * 60;
    return mins > 0 ? `${hours}.5` : `${hours}`;
  }

  function parseTime(timeStr) {
    const match = timeStr.match(/(\d+):(\d+)(am|pm)/);
    if (!match) return 0;
    let hour = parseInt(match[1]);
    const min = parseInt(match[2]);
    const period = match[3];
    if (period === 'pm' && hour !== 12) hour += 12;
    if (period === 'am' && hour === 12) hour = 0;
    return hour + min / 60;
  }

  // Get the next Monday from today
  function getNextMonday() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysUntilMonday = dayOfWeek === 0 ? 1 : (8 - dayOfWeek) % 7 || 7;
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + daysUntilMonday);
    return nextMonday.toISOString().split('T')[0];
  }

  // Get today's date for min date
  function getToday() {
    return new Date().toISOString().split('T')[0];
  }

  // Format date for display
  function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  }

  // Check if selected date is a Monday
  function isMonday(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.getDay() === 1;
  }

  const handleStartTracking = async () => {
    await startTracking(selectedDate, { bedtimeTarget, wakeTarget });
    navigate('/rankings');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(group?.code || '');
  };

  // Mock members for now - in reality this would come from the group
  const members = group?.members || [user];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="relative px-4 py-6">
          <div className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-1">
            Your Group
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            {group?.name || 'My Group'}
          </h1>
        </div>

        {/* Group Code */}
        <div className="px-4 pb-4">
          <Card className="p-4" hover onClick={handleCopyCode}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Invite Code
                </div>
                <div className="text-2xl font-mono font-bold tracking-[0.2em] text-amber-500">
                  {group?.code || '------'}
                </div>
              </div>
              <div className="text-zinc-500 text-sm">
                Tap to copy
              </div>
            </div>
          </Card>
        </div>
      </header>

      {/* Members Section */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
            Members ({members.length})
          </h2>
        </div>

        <Card className="divide-y divide-white/5 mb-6">
          {members.map((member, index) => (
            <div key={member.id || index} className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                member.id === user?.id
                  ? 'bg-amber-500 text-black'
                  : 'bg-zinc-800 text-zinc-300'
              }`}>
                {member.avatar || member.name?.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${member.id === user?.id ? 'text-amber-500' : 'text-white'}`}>
                  {member.name}
                  {member.id === user?.id && <span className="text-zinc-500 text-sm ml-2">(you)</span>}
                </div>
                {member.trackingStartDate ? (
                  <div className="text-xs text-zinc-500">
                    Tracking since {formatDate(member.trackingStartDate)}
                  </div>
                ) : (
                  <div className="text-xs text-zinc-500">Not yet tracking</div>
                )}
              </div>
              {member.id === user?.id && !member.trackingStartDate && (
                <div className="text-xs bg-amber-500/20 text-amber-500 px-2 py-1 rounded font-medium">
                  Set up below
                </div>
              )}
            </div>
          ))}

          {members.length < 5 && (
            <div className="p-4 text-center">
              <p className="text-zinc-500 text-sm mb-2">
                Invite more friends to join!
              </p>
              <p className="text-zinc-600 text-xs">
                Share the code above (groups work best with 3-6 people)
              </p>
            </div>
          )}
        </Card>

        {/* Sleep Targets Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            Set Your Sleep Targets
          </h2>

          <Card className="p-5">
            <p className="text-zinc-300 text-sm mb-4">
              Sleep consistency matters more than hitting a "perfect" bedtime. Set your
              personal targets and we'll score based on how consistently you hit them.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Bedtime Target */}
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
                  Target Bedtime
                </label>
                <select
                  value={bedtimeTarget}
                  onChange={(e) => setBedtimeTarget(e.target.value)}
                  className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500 appearance-none cursor-pointer"
                >
                  {bedtimeOptions.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              {/* Wake Target */}
              <div>
                <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
                  Target Wake Time
                </label>
                <select
                  value={wakeTarget}
                  onChange={(e) => setWakeTarget(e.target.value)}
                  className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500 appearance-none cursor-pointer"
                >
                  {wakeOptions.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sleep Duration Display */}
            <div className="bg-dark-800/50 rounded-lg p-3 text-center">
              <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                Sleep Duration
              </div>
              <div className="text-2xl font-bold text-amber-500">
                {calculateSleepDuration(bedtimeTarget, wakeTarget)} hours
              </div>
              <div className="text-zinc-500 text-xs mt-1">
                {parseFloat(calculateSleepDuration(bedtimeTarget, wakeTarget)) >= 7 && parseFloat(calculateSleepDuration(bedtimeTarget, wakeTarget)) <= 8.5
                  ? '✓ Optimal range (7-8.5 hours)'
                  : parseFloat(calculateSleepDuration(bedtimeTarget, wakeTarget)) < 7
                    ? 'Consider adding more sleep time'
                    : 'Consider slightly less sleep time'}
              </div>
            </div>
          </Card>
        </div>

        {/* Start Tracking Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-3">
            Start Tracking
          </h2>

          <Card className="p-5">
            <p className="text-zinc-300 text-sm mb-4">
              Choose when to start your first 7-day tracking cycle. You'll check in daily
              and complete a weekly review at the end.
            </p>

            {/* Date Selection */}
            <div className="mb-4">
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
                Start Date
              </label>
              <div
                className="bg-dark-800 border border-white/10 rounded-lg p-3 cursor-pointer hover:border-white/20 transition-colors"
                onClick={() => setShowDatePicker(!showDatePicker)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">
                      {formatDate(selectedDate)}
                    </div>
                    {isMonday(selectedDate) && (
                      <div className="text-xs text-emerald-400 mt-0.5">
                        Recommended - starts on Monday
                      </div>
                    )}
                  </div>
                  <div className="text-zinc-500">
                    Change
                  </div>
                </div>
              </div>

              {showDatePicker && (
                <div className="mt-2">
                  <input
                    type="date"
                    value={selectedDate}
                    min={getToday()}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setShowDatePicker(false);
                    }}
                    className="w-full bg-dark-800 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500"
                  />
                  <p className="text-xs text-zinc-500 mt-2">
                    We recommend starting on a Monday so your weekly cycle aligns with
                    the calendar week, but you can choose any day.
                  </p>
                </div>
              )}
            </div>

            {/* What to expect */}
            <div className="bg-dark-800/50 rounded-lg p-3 mb-4">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                What to expect
              </div>
              <ul className="text-sm text-zinc-400 space-y-1.5">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Daily check-in (~60 seconds)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Weekly lifestyle review on day 7</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>Rankings update after each cycle</span>
                </li>
              </ul>
            </div>

            <Button fullWidth onClick={handleStartTracking}>
              Start Tracking on {formatDate(selectedDate).split(',')[0]}
            </Button>
          </Card>
        </div>

        {/* How Scoring Works Link */}
        <Card
          hover
          onClick={() => navigate('/how-scoring-works')}
          className="p-4 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                ?
              </div>
              <span className="font-medium text-white">How Scoring Works</span>
            </div>
            <span className="text-zinc-600">→</span>
          </div>
        </Card>

        {/* Logout */}
        <div className="pt-4 border-t border-white/5">
          <button
            onClick={logout}
            className="w-full text-center text-zinc-500 hover:text-zinc-300 text-sm py-2 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupDashboard;
