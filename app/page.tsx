'use client';

import { useState } from 'react';
import { requestNotificationPermission } from '@/lib/firebase';

export default function FCMTokenPage() {
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateToken = async () => {
    setIsLoading(true);
    setStatus({ message: 'Requesting notification permission...', type: 'info' });

    try {
      const token = await requestNotificationPermission();
      if (token) {
        setToken(token);
        setStatus({ message: 'Token generated successfully!', type: 'success' });
      } else {
        setStatus({ message: 'Notification permission denied. Token cannot be generated.', type: 'error' });
      }
    } catch (error) {
      setStatus({
        message: `Error: ${error instanceof Error ? error.message : 'Failed to generate token'}`,
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToken = () => {
    if (!token) return;
    navigator.clipboard.writeText(token);
    setStatus({ message: 'Token copied to clipboard!', type: 'success' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full border border-gray-200">
        
        <h1 className="text-3xl font-bold text-gray-800 text-center">FCM Token Generator</h1>
        <p className="text-gray-600 text-center mt-2">
          Generate Firebase Cloud Messaging device tokens
        </p>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <h2 className="font-semibold text-yellow-800">Setup Instructions</h2>
          <p className="text-yellow-700 text-sm mt-1">
            Replace the Firebase config placeholder in <b>lib/firebase.ts</b> with your actual Firebase project details.
          </p>
        </div>

        <button
          onClick={handleGenerateToken}
          disabled={isLoading}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating...' : 'Generate Token'}
        </button>

        <div className="mt-4 relative">
          <textarea
            className="w-full h-40 border border-gray-300 p-3 rounded-xl bg-gray-50 text-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            placeholder="Your FCM token will appear here..."
            value={token}
            readOnly
          />

          {token && (
            <button
              onClick={handleCopyToken}
              className="absolute top-2 right-2 bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 rounded-lg transition"
              title="Copy token"
            >
              📋
            </button>
          )}
        </div>

        {status && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm ${
              status.type === 'success'
                ? 'bg-green-100 text-green-800'
                : status.type === 'error'
                ? 'bg-red-100 text-red-800'
                : 'bg-blue-100 text-blue-800'
            }`}
          >
            {status.message}
          </div>
        )}
      </div>
    </div>
  );
}
