import React, { useState } from 'react';

interface ApiKeyPanelProps {
  onSave: (apiKey: string) => void;
}

const ApiKeyPanel: React.FC<ApiKeyPanelProps> = ({ onSave }) => {
  const [key, setKey] = useState('');

  const handleSave = () => {
    if (key.trim()) {
      onSave(key.trim());
    }
  };

  return (
    <div className="bg-slate-800 border border-cyan-500/30 rounded-lg p-6 mb-8">
      <h2 className="text-lg font-semibold text-white mb-2">Yêu cầu API Key</h2>
      <p className="text-sm text-slate-400 mb-4">
        Để sử dụng công cụ này, bạn cần cung cấp API Key của Google AI Studio. Key của bạn sẽ được lưu trữ cục bộ trên trình duyệt.
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          className="flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          placeholder="Dán API Key của bạn vào đây"
          aria-label="Google AI Studio API Key"
        />
        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-md font-semibold bg-cyan-500 text-white hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-colors text-sm"
        >
          Lưu Key
        </button>
      </div>
      <a
        href="https://aistudio.google.com/api-keys"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-cyan-400 hover:text-cyan-300 mt-3 inline-block"
      >
        Lấy API Key từ Google AI Studio →
      </a>
    </div>
  );
};

export default ApiKeyPanel;