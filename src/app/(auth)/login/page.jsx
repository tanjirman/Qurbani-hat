'use client';
import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { user, setUser, loading } = useContext(AuthContext);
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);

  const handleLogin = (e) => {
    e.preventDefault();

    // Simulated login logic for your project
    // In a real app, you'd call your Firebase or API here
    if (email && password.length >= 6) {
      const userData = {
        email,
        name: email.split('@')[0], // Simple name extraction
        role: 'student'
      };

      setUser(userData);
      toast.success(`Welcome back, ${userData.name}!`);
      router.push('/');
    } else {
      toast.error("Please enter valid credentials (min. 6 characters)");
    }
  };

  if (loading) return null; // Let the global loader handle this

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 p-10 border border-slate-100">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Qurbani<span className="text-green-600">Hat</span>
          </h1>
          <p className="text-slate-400 text-sm font-bold mt-2 uppercase tracking-widest">
            Member Access
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-xs font-black text-slate-400 uppercase ml-2 mb-2 block">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@university.edu"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-xs font-black text-slate-400 uppercase ml-2 mb-2 block">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-2xl transition-all active:scale-[0.98] shadow-lg"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm">
            Do not have an account?{' '}
            <Link href="/register" className="text-green-600 font-bold hover:underline">
              Create One
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}