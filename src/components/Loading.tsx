import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center">
        <div className="text-8xl mb-4 animate-pulse">⛩️</div>
        <div className="text-white text-xl font-semibold tracking-wider">KAIZEN</div>
        <div className="text-gray-400 text-sm mt-2">Loading...</div>
      </div>
    </div>
  );
};

export default Loading;
