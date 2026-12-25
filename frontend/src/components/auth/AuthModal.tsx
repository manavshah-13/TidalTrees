import React, { useState } from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { authAPI } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';
import { useDialogAccessibility } from '../../hooks/useDialogAccessibility';
import { BioButton } from '../ui/BioButton';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INPUT_CLASS =
  'w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();

  const dialogRef = useDialogAccessibility(isOpen, onClose);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!username.trim() || !password) {
      setErrorMsg('Username and password are required.');
      return;
    }
    if (mode === 'register' && password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'register') {
        await authAPI.register({ username: username.trim(), email: email.trim(), password });
        toast.success('Account created! Sign in with your credentials.');
        setMode('login');
        setPassword('');
      } else {
        const res = await authAPI.login({ username: username.trim(), password });
        const token = res.data?.access_token;
        if (!token) throw new Error('No token received');
        localStorage.setItem('token', token);
        const meRes = await authAPI.getMe();
        login(token, meRes.data);
        toast.success(`Welcome back, ${meRes.data.username}`);
        onClose();
      }
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      const detail = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
      if (typeof detail === 'string') {
        setErrorMsg(detail);
      } else if (status === 401) {
        setErrorMsg('Invalid username or password.');
      } else if (status === 429) {
        setErrorMsg('Too many attempts. Please wait a moment before trying again.');
      } else {
        setErrorMsg('Unable to reach the authentication server. Check your connection.');
      }
      toast.error('Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1419]/45 p-4 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        tabIndex={-1}
        className="bio-glass-strong relative w-full max-w-md rounded-md p-6 sm:p-7 animate-page-enter focus:outline-none"
      >
        <div className="flex items-center justify-between">
          <h2 id="auth-modal-title" className="font-display text-xl font-semibold text-ink-primary">
            {mode === 'login' ? 'Sign in to TidalTrees' : 'Join as a steward'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close auth modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary hover:bg-[#f5f6f5] hover:text-ink-primary cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-[#0f1419]/14 bg-input-bg p-1">
          <button
            type="button"
            aria-pressed={mode === 'login'}
            onClick={() => {
              setMode('login');
              setErrorMsg(null);
            }}
            className={`min-h-[40px] rounded-lg py-2 text-xs font-medium cursor-pointer transition-colors ${
              mode === 'login'
                ? 'bg-[#0d6e4f]/12 text-[#0f1419]'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            aria-pressed={mode === 'register'}
            onClick={() => {
              setMode('register');
              setErrorMsg(null);
            }}
            className={`min-h-[40px] rounded-lg py-2 text-xs font-medium cursor-pointer transition-colors ${
              mode === 'register'
                ? 'bg-[#0d6e4f]/12 text-[#0f1419]'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Register
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-[#b42318]/40 bg-[#f7e7e4] px-3.5 py-2.5 text-xs text-[#8c2718]"
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="auth-username" className="mb-1.5 block text-xs text-ink-secondary">
              Username
            </label>
            <input
              id="auth-username"
              type="text"
              required
              autoComplete="username"
              maxLength={64}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="coastal_ranger"
              className={INPUT_CLASS}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-xs text-ink-secondary">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.org"
                className={INPUT_CLASS}
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-xs text-ink-secondary">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={INPUT_CLASS}
            />
          </div>

          <BioButton
            type="submit"
            disabled={loading}
            className="w-full"
            leftIcon={
              mode === 'login' ? (
                <LogIn className="h-4 w-4" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )
            }
          >
            {loading
              ? 'Processing...'
              : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
          </BioButton>
        </form>
      </div>
    </div>
  );
};
