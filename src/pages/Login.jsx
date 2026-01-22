import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../components/ui';
import { ArrowLeftIcon } from '../components/icons/PillarIcons';
import { useApp } from '../context/AppContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await login(formData.email, formData.password);
      navigate('/rankings');
    } catch (err) {
      setError('Invalid email or password');
    }
    setLoading(false);
  };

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
        <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
        <p className="text-zinc-500 mb-8">Sign in to your account</p>

        <div className="space-y-4 mb-8">
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="alex@email.com"
            error={error && ' '}
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="••••••••"
            error={error}
          />
        </div>

        <Button
          fullWidth
          onClick={handleLogin}
          loading={loading}
          disabled={!formData.email || !formData.password}
        >
          Sign In
        </Button>

        <button className="w-full mt-4 text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
          Forgot password?
        </button>
      </div>
    </div>
  );
};

export default Login;
