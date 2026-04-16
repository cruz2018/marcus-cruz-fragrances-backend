"use client";
import React, { useEffect, useState } from 'react';

// Define the shape of a login log entry
interface LoginLog {
  id: string; // Unique identifier for the log entry
  email: string; // User's email address
  success: boolean; // Whether login was successful
  ip?: string; // Optional IP address
  timestamp: string; // ISO timestamp of the login attempt
}

// Main component for the admin login logs dashboard
export default function AdminLoginLogs() {
  // State for all logs fetched from the backend
  const [logs, setLogs] = useState<LoginLog[]>([]);
  // Loading state for data fetching
  const [loading, setLoading] = useState(true);
  // Error message state
  const [error, setError] = useState('');
  // Search input state (for email)
  const [search, setSearch] = useState('');
  // Status filter state: all, success, or fail
  const [status, setStatus] = useState<'all' | 'success' | 'fail'>('all');
  // Date range filter states
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Fetch logs from the backend API on component mount
  useEffect(() => {
    async function fetchLogs() {
      setLoading(true); // Start loading
      setError(''); // Clear previous errors
      try {
        // Get JWT token from localStorage
        const token = localStorage.getItem('accessToken');
        // Fetch logs from backend API with Authorization header
        const res = await fetch('http://localhost:3001/api/admin/login-loggar', {
          headers: { Authorization: token ? `Bearer ${token}` : '' },
        });
        // If response is not OK, throw error
        if (!res.ok) throw new Error('Could not fetch logs');
        // Parse JSON response
        const data = await res.json();
        setLogs(data); // Store logs in state
      } catch {
        setError('Error fetching logs'); // Set error message
      }
      setLoading(false); // Stop loading
    }
    fetchLogs(); // Call fetch function
  }, []); // Only run on mount

  // Filtering logic for logs based on search and filters
  const filteredLogs = logs.filter(log => {
    // Check if email matches search (case-insensitive, partial)
    const matchesEmail = search === '' || log.email.toLowerCase().includes(search.toLowerCase());
    // Check if status matches filter
    const matchesStatus =
      status === 'all' ||
      (status === 'success' && log.success) ||
      (status === 'fail' && !log.success);
    // Parse log timestamp to Date
    const logDate = new Date(log.timestamp);
    // Check if log is after or on dateFrom (if set)
    const matchesFrom = !dateFrom || logDate >= new Date(dateFrom);
    // Check if log is before or on dateTo (if set, includes full day)
    const matchesTo = !dateTo || logDate <= new Date(dateTo + 'T23:59:59');
    // Only include logs that match all filters
    return matchesEmail && matchesStatus && matchesFrom && matchesTo;
  });

  // Render the dashboard UI
  return (
    <div className="max-w-3xl mx-auto mt-10">
      {/* Page title */}
      <h1 className="text-3xl font-bold mb-6">Login Logs (Admin)</h1>
      {/* Filter/search controls */}
      <div className="mb-4 flex flex-wrap gap-4 items-center">
        {/* Search by email input */}
        <input
          type="text"
          placeholder="Search by email"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        {/* Status filter dropdown */}
        <select value={status} onChange={e => setStatus(e.target.value as any)} className="border px-2 py-1 rounded">
          <option value="all">All</option>
          <option value="success">Success</option>
          <option value="fail">Fail</option>
        </select>
        {/* Date range filter: From */}
        <label className="flex items-center gap-1">
          From:
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border px-2 py-1 rounded" />
        </label>
        {/* Date range filter: To */}
        <label className="flex items-center gap-1">
          To:
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border px-2 py-1 rounded" />
        </label>
        {/* Clear all filters button */}
        <button
          onClick={() => { setSearch(''); setStatus('all'); setDateFrom(''); setDateTo(''); }}
          className="ml-2 px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
        >
          Clear
        </button>
      </div>
      {/* Loading and error messages */}
      {loading && <p>Loading logs...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {/* Logs table */}
      <table className="w-full border border-gray-300 rounded-lg">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4">Email</th>
            <th className="py-2 px-4">Success</th>
            <th className="py-2 px-4">IP Address</th>
            <th className="py-2 px-4">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {/* Render filtered logs as table rows */}
          {filteredLogs.map(log => (
            <tr key={log.id} className="border-t">
              {/* Email column */}
              <td className="py-2 px-4">{log.email}</td>
              {/* Success column (Yes/No) */}
              <td className="py-2 px-4">{log.success ? 'Yes' : 'No'}</td>
              {/* IP address column (or dash if missing) */}
              <td className="py-2 px-4">{log.ip || '-'}</td>
              {/* Timestamp column (localized string) */}
              <td className="py-2 px-4">{new Date(log.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
