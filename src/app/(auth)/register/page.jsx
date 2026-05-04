import { registerUser } from "@/lib/actions/auth";
import Link from 'next/link';

const Register = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-xl p-10 border border-slate-100">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Join <span className="text-green-600">QurbaniHat</span>
          </h1>
          <p className="text-slate-400 text-sm font-bold mt-2 uppercase tracking-widest">
            Student Marketplace
          </p>
        </div>

        {/* The 'action' attribute connects the form to the server logic */}
        <form action={registerUser} className="space-y-5">
          <div>
            <label className="text-xs font-black text-slate-400 uppercase ml-2 mb-2 block">Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Tanjir Mahbub"
              required
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-black text-slate-400 uppercase ml-2 mb-2 block">Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="tanjir@university.edu"
              required
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-black text-slate-400 uppercase ml-2 mb-2 block">Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              required
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-800 text-white font-black py-5 rounded-2xl transition-all shadow-lg"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm">
            Already a member?{' '}
            <Link href="/login" className="text-green-600 font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
    );
};

export default Register;