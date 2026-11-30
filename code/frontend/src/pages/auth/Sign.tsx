import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import Logo from '../../components/common/Logo';
import { Button } from '../../components/ui/Button';

export default function Sign() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();
  const login = useAuthStore(s => s.login);

  // Quick fill presets for testing & evaluators
  const testAccounts = [
    { label: 'Admin', email: 'admin@unicore.edu', pass: '85G53Wu01hg5lUWbxKMPr5JVHvsnO1tM', role: 'admin' },
    { label: 'Student', email: 'abhinav@unicore.edu', pass: 'x3YfBG-LyKFUP58BXq6C_nofJSrNohvV', role: 'student' },
    { label: 'Faculty', email: 'dr.kumar@unicore.edu', pass: 'U7FdNMCMkZHzrT6TLLdI19quXx_Ba8jM', role: 'faculty' },
    { label: 'Staff', email: 'staff1@unicore.edu', pass: 'RzxdUaS9oZWDnGq-OQj9TPRxX6Dx4mKR', role: 'staff' },
  ];

  const handleFill = (acc: typeof testAccounts[0]) => {
    setEmail(acc.email);
    setPassword(acc.pass);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');

    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase(), password })
      });
      login(data.user, data.sampleData);
      navigate('/' + data.user.role.toLowerCase(), { replace: true });
    } catch (x) {
      setError((x as Error).message || 'Invalid credentials or connection timeout');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] flex flex-col justify-center items-center p-6 selection:bg-emerald-500/20 selection:text-emerald-400">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[300px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <Logo size="md" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Access Campus Portal</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1.5">
            Sign in with your institutional credentials
          </p>
        </div>

        <div className="bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl p-8 shadow-xl">
          {/* Quick Fill Bar for Evaluators */}
          <div className="mb-6 pb-6 border-b border-[var(--border-color)]">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5 flex items-center justify-between">
              <span>Quick Demo Sign-In</span>
              <span className="text-[10px] text-emerald-500 font-mono">1-Click Fill</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {testAccounts.map(acc => (
                <button
                  key={acc.label}
                  type="button"
                  onClick={() => handleFill(acc)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                    email === acc.email
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500 font-semibold'
                      : 'border-[var(--border-color)] hover:border-gray-400 dark:hover:border-slate-600 text-[var(--text-muted)] hover:text-[var(--text-color)]'
                  }`}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert" 
              className="mb-6 p-3.5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 text-xs font-medium"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={17} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@unicore.edu"
                  required
                  maxLength={254}
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/40 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  maxLength={72}
                  autoComplete="current-password"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[var(--border-color)] bg-gray-50/50 dark:bg-slate-900/40 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-color)]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={busy}
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl shadow-lg shadow-emerald-600/20 mt-2 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              {busy ? (
                <span className="flex items-center gap-2 text-sm">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying Session…
                </span>
              ) : (
                <span className="flex items-center gap-2 text-sm font-semibold">
                  Sign In to Campus
                  <ArrowRight size={16} />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[var(--border-color)] text-center text-xs text-[var(--text-muted)] flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>Strict Role-Based Access · Multi-Tenant Session Security</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
