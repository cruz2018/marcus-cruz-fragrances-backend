"use client";
// Registration form for new users
import React, { useState, SyntheticEvent } from 'react';

// Main Register component
export default function Register() {
  // State for form fields and feedback
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handles form submission and registration API call
  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    // Validate all fields are filled
    if (!email || !password || !firstName || !lastName) {
      setError('All fields are required');
      setLoading(false);
      return;
    }
    try {
      // Send registration request to backend
      const res = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, firstName, lastName })
      });
      const data = await res.json();
      // Handle error from backend
      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }
      // Show success message
      setSuccess('Registration successful! You can now log in.');
      setLoading(false);
    } catch (err) {
      // Handle network error
      setError('Network error during registration');
      setLoading(false);
    }
  };

  // Render registration form UI
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f5f5] font-sans">
      <div className="bg-white rounded-2xl shadow-lg max-w-[480px] w-full px-6 sm:px-10 lg:px-16 py-10 flex flex-col items-center border border-gray-100">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
          <div className="flex flex-col gap-1 mb-2 text-left">
            {/* Form title and description */}
            <label htmlFor="register" className="text-2xl font-bold text-black">Create Account</label>
            <p className="text-gray-500 text-base">Fill in your details to register</p>
          </div>
          {/* First name input */}
          <input
            id="firstName"
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="First Name"
            autoComplete="given-name"
          />
          {/* Last name input */}
          <input
            id="lastName"
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="Last Name"
            autoComplete="family-name"
          />
          {/* Email input */}
          <input
            id="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="Email"
            autoComplete="email"
          />
          {/* Password input */}
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-base bg-white focus:outline-none focus:border-blue-600 transition-colors placeholder-gray-400 font-medium shadow-sm"
            aria-label="Password"
            autoComplete="new-password"
          />
          {/* Error and success messages */}
          {error && <div className="text-red-500 text-sm mb-2" aria-live="polite">{error}</div>}
          {success && <div className="text-green-600 text-sm mb-2" aria-live="polite">{success}</div>}
          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-base disabled:opacity-50 shadow-sm border border-gray-200 mt-1"
            disabled={loading}
            aria-label="Create Account"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
