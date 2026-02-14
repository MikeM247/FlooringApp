'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('customer@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await signIn('credentials', { email, password, callbackUrl: '/dashboard', redirect: false });
    if (result?.error) setError(result.error);
    else window.location.href = '/dashboard';
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <form className="w-full rounded-lg bg-white p-6 shadow" onSubmit={onSubmit}>
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="mb-4 mt-2 text-sm text-stone-600">Use seeded customer credentials.</p>
        <label className="mb-2 block text-sm">Email</label>
        <input className="mb-4 w-full rounded border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="mb-2 block text-sm">Password</label>
        <input className="mb-4 w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}
        <button className="w-full rounded bg-emerald-700 px-4 py-2 text-white" type="submit">Sign in</button>
      </form>
    </main>
  );
}
