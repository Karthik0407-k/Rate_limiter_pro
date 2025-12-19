import React, { useState } from 'react';

function App() {
  const [number, setNumber] = useState('-');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRandomNumber = async () => {
    setLoading(true);
    setError(''); // Clear previous errors

    try {
      // Connect to your Node.js backend
      const response = await fetch('http://localhost:5000/api/random');
      
      // Parse the JSON response
      const data = await response.json();

      if (response.status === 429) {
        // CASE 1: Rate Limit Hit (HTTP 429)
        setError(data.message); // "Slow down! Try again in a few seconds."
      } else if (response.ok) {
        // CASE 2: Success (HTTP 200)
        setNumber(data.number);
      } else {
        // CASE 3: Other Server Errors
        setError("Something went wrong on the server.");
      }
    } catch (err) {
      // CASE 4: Network Error (Backend not running)
      setError("Failed to connect. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center border border-gray-700">
        
        {/* Header */}
        <h1 className="text-gray-400 text-sm uppercase tracking-widest mb-6 font-bold">
          Rate Limited Generator
        </h1>

        {/* Number Display Area */}
        <div className="bg-gray-900 rounded-xl h-32 flex items-center justify-center mb-6 border-2 border-gray-700 shadow-inner relative overflow-hidden">
          {loading ? (
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          ) : (
            <span className={`text-6xl font-mono font-bold ${typeof number === 'number' ? 'text-blue-400' : 'text-gray-600'}`}>
              {number}
            </span>
          )}
        </div>

        {/* Error Message Section (Reserved Height prevents jumping) */}
        <div className="h-6 mb-4 flex items-center justify-center">
          {error && (
            <p className="text-red-400 text-xs font-semibold animate-pulse flex items-center gap-1">
              <span>⚠️</span> {error}
            </p>
          )}
        </div>

        {/* The Button */}
        <button
          onClick={fetchRandomNumber}
          disabled={loading}
          className={`w-full py-3 px-6 rounded-lg text-white font-semibold transition-all duration-200 
            ${loading 
              ? 'bg-gray-700 cursor-not-allowed text-gray-400' 
              : 'bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] active:scale-95'
            }`}
        >
          {loading ? 'Generating...' : 'Get Number'}
        </button>

        {/* Footer Note */}
        <p className="mt-6 text-gray-500 text-xs">
          
        </p>
      </div>
    </div>
  );
}

export default App;