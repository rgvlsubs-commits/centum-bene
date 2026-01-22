import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';
import { CodeInput } from '../components/ui/Input';
import { ArrowLeftIcon } from '../components/icons/PillarIcons';
import { useApp } from '../context/AppContext';

const JoinGroup = () => {
  const navigate = useNavigate();
  const { joinGroup } = useApp();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (code.length !== 6) {
      setError('Please enter a valid 6-character code');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await joinGroup(code);
      navigate('/rankings');
    } catch (err) {
      setError('Invalid group code');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="px-4 py-3 border-b border-white/5">
        <button
          onClick={() => navigate('/signup')}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Back
        </button>
      </nav>

      <div className="flex-1 flex flex-col justify-center px-6 pb-20">
        <h1 className="text-3xl font-bold mb-2">Enter group code</h1>
        <p className="text-zinc-500 mb-8">Ask your friend for the 6-character code</p>

        <div className="mb-8">
          <CodeInput
            value={code}
            onChange={setCode}
            placeholder="ABC123"
            error={error}
          />
        </div>

        <Button
          fullWidth
          onClick={handleJoin}
          loading={loading}
          disabled={code.length !== 6}
        >
          Join Group
        </Button>
      </div>
    </div>
  );
};

export default JoinGroup;
