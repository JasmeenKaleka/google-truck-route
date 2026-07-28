'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
    const router = useRouter();
const supabase = createClient();

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError('');

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setError(error.message);
    setLoading(false);
    return;
  }

  router.push('/admin');
};
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="grid min-h-screen lg:grid-cols-[420px_1fr]">

        {/* Left Panel */}
        <aside className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0 bg-[url('/images/admin-login-bg.png')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-slate-950/80" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white">

            <div className="pt-10">
              
              <h1 className="mb-6 text-6xl font-extrabold leading-tight">
                Admin
                <br />
                Portal
              </h1>

              <div className="mb-10 h-1 w-20 rounded bg-orange-500" />

              <p className="max-w-xs text-lg leading-8 text-slate-300">
Securely manage content,
users, analytics and
website settings from
one centralized dashboard.
              </p>
            </div>

            <div className="space-y-8">

              <Feature
                title="Content Management"
                description="Blogs, Videos, Resources"
              />

              <Feature
                title="User Management"
                description="Admin accounts & permissions"
              />

              <Feature
                title="Website Settings"
                description="SEO, FAQ, Homepage & Announcements"
              />

              <p className="pt-10 text-sm text-slate-400">
                © 2026 Google Truck Route
              </p>

            </div>

          </div>
        </aside>

        {/* Right Panel */}

        <section className="flex items-center justify-center p-8">

          <div className="w-full max-w-xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-2xl">

            <div className="mb-10 text-center">

              <img
                src="/logos/logo.png"
                alt="Logo"
                className="mx-auto mb-6 h-28 w-28 rounded-full bg-orange-500 p-5 shadow-xl"
              />

              <h1 className="mb-3 text-5xl font-extrabold text-slate-900">
                Admin Portal
              </h1>

              <p className="mx-auto max-w-md text-lg leading-8 text-slate-500">
                Sign in to manage blogs, videos, resources and website settings.
              </p>

            </div>

            <form onSubmit={handleLogin} className="space-y-6">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Enter Email"
  className="h-14 w-full rounded-xl border border-slate-300 bg-white px-4 text-lg text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
/>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

               <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Enter your password"
  className="h-14 w-full rounded-xl border border-slate-300 bg-white px-4 text-lg text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
/>
              </div>
{error && (
  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
    {error}
  </div>
)}
              <button
  type="submit"
  disabled={loading}
  className="mt-4 h-14 w-full rounded-xl bg-orange-500 text-lg font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? 'Signing In...' : 'Sign In'}
</button>

            </form>

            <div className="mt-10 border-t pt-8">

              <div className="rounded-xl bg-slate-50 p-5">

                <h3 className="mb-2 font-semibold text-slate-800">
                  Secure Administrator Access
                </h3>

                <p className="text-sm leading-7 text-slate-500">
                  This portal is restricted to authorized administrators.
                  All login attempts and administrative actions are logged.
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-slate-400">{description}</p>
    </div>
  );
}