import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../components/ui';
import { ArrowLeftIcon, CheckIcon } from '../components/icons/PillarIcons';
import { useApp } from '../context/AppContext';

const SignUp = () => {
  const navigate = useNavigate();
  const { signup } = useApp();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setLoading(true);
    try {
      await signup(formData.name, formData.email, formData.password);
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
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors"
          >
            <ArrowLeftIcon size={16} />
            Back
          </button>
        </nav>

        <div className="flex-1 flex flex-col justify-center px-6 pb-20">
          <h1 className="text-3xl font-bold mb-2">Create your account</h1>
          <p className="text-zinc-500 mb-8">Join the longevity movement</p>

          <div className="space-y-4 mb-8">
            <Input
              label="Your name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Alex Smith"
            />
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="alex@email.com"
            />
            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>

          <Button
            fullWidth
            onClick={handleSignup}
            loading={loading}
            disabled={!formData.name || !formData.email || !formData.password}
          >
            Continue
          </Button>
        </div>
      </div>
    );
  }

  // Step 1: Create or Join Group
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

      <div className="flex-1 flex flex-col justify-center px-6 pb-20">
        <h1 className="text-3xl font-bold mb-2">Join a group</h1>
        <p className="text-zinc-500 mb-8">Accountability is everything</p>

        <div className="space-y-4">
          <Card
            hover
            onClick={() => navigate('/create-group')}
            className="p-6"
          >
            <div className="font-semibold text-white mb-1">Create a new group</div>
            <div className="text-sm text-zinc-500">Start a group and invite friends</div>
          </Card>

          <Card
            hover
            onClick={() => navigate('/join-group')}
            className="p-6"
          >
            <div className="font-semibold text-white mb-1">Join an existing group</div>
            <div className="text-sm text-zinc-500">I have a group code</div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
