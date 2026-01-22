import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../components/ui';
import { ArrowLeftIcon, CheckIcon } from '../components/icons/PillarIcons';
import { useApp } from '../context/AppContext';

const CreateGroup = () => {
  const navigate = useNavigate();
  const { createGroup } = useApp();
  const [groupName, setGroupName] = useState('');
  const [groupCode, setGroupCode] = useState('');
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      const group = await createGroup(groupName);
      setGroupCode(group.code);
      setStep(1);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  if (step === 0) {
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
          <h1 className="text-3xl font-bold mb-2">Name your group</h1>
          <p className="text-zinc-500 mb-8">Something your friends will recognize</p>

          <div className="mb-8">
            <Input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="The Longevity Squad"
              className="text-lg"
            />
          </div>

          <Button
            fullWidth
            onClick={handleCreate}
            loading={loading}
            disabled={!groupName}
          >
            Create Group
          </Button>
        </div>
      </div>
    );
  }

  // Show group code
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="px-4 py-3 border-b border-white/5">
        <button
          onClick={() => setStep(0)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Back
        </button>
      </nav>

      <div className="flex-1 flex flex-col justify-center px-6 pb-20 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
          <CheckIcon size={32} className="text-emerald-400" />
        </div>

        <h1 className="text-3xl font-bold mb-2">{groupName}</h1>
        <p className="text-zinc-500 mb-8">Share this code with your friends</p>

        <Card className="p-6 mb-6" glow>
          <div className="text-sm text-zinc-500 mb-2">Group Code</div>
          <div className="text-4xl font-mono font-bold tracking-[0.3em] text-gradient-amber">
            {groupCode}
          </div>
        </Card>

        <div className="space-y-3">
          <Button fullWidth onClick={() => navigate('/rankings')}>
            Go to Rankings
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => {
              navigator.clipboard.writeText(groupCode);
            }}
          >
            Copy Invite Link
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateGroup;
