"use client";
import React, { useState, SyntheticEvent } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (!email) {
      setError('E-post krävs');
      setLoading(false);
      return;
    }
    if (!password) {
      setError('Lösenord krävs');
      setLoading(false);
      return;
    }
    try {
      // Force API URL to localhost:3001 for development
      const apiUrl = 'http://localhost:3001';
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Inloggning misslyckades');
        setLoading(false);
        return;
      }
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
      }
      window.location.href = '/';
    } catch (err) {
      setError('Nätverksfel vid inloggning');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f5f5] font-sans">
      {/* Logo */}
      <div className="mb-12">
        <span className="text-4xl font-extrabold tracking-widest text-black">MARCUS CRUZ</span>
      </div>
      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-lg max-w-[480px] w-full px-6 sm:px-10 lg:px-16 py-10 flex flex-col items-center border border-gray-100">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
          <div className="flex flex-col gap-1 mb-2 text-left">
            <label htmlFor="email" className="text-2xl font-bold text-black">Logga in</label>
            <p className="text-gray-500 text-base">Logga in eller skapa ett konto</p>
          </div>
          <button
            type="button"
            className="w-full !bg-blue-600 !text-white py-3 rounded-lg font-semibold text-base mb-2 transition-colors duration-150 hover:!bg-blue-700 focus:!bg-blue-700"
            aria-label="Logga in med shop"
            tabIndex={0}
          >
            Logga in med shop
          </button>
          <div className="flex items-center w-full mb-2">
            <hr className="flex-grow border-gray-200" />
            <span className="mx-3 text-gray-400 text-sm">eller</span>
            <hr className="flex-grow border-gray-200" />
          </div>
          <input
            id="email"
            type="email"
            placeholder="E-post"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="E-post"
            autoComplete="email"
          />
          <input
            id="password"
            type="password"
            placeholder="Lösenord"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="Lösenord"
            autoComplete="current-password"
          />
          {error && <div className="text-red-500 text-sm mb-2" aria-live="polite">{error}</div>}
          <button
            type="submit"
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold text-base disabled:opacity-50 shadow-sm border border-gray-200 mt-1"
            disabled={loading}
            aria-label="Fortsätt"
          >
            Fortsätt
          </button>
          <a href="/register" className="text-center text-sm text-gray-500 hover:underline mt-1" tabIndex={0}>Create account</a>
        </form>
        {/* Footer Terms */}
        <div className="w-full flex justify-center mt-6">
          <a href="#" className="text-blue-600 text-sm hover:underline" tabIndex={0}>Användarvillkor</a>
        </div>
      </div>
    </div>
  );
}