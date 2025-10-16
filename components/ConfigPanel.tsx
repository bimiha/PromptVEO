import React from 'react';
import { type Config } from '../types';
import { SparklesIcon } from './icons';

interface ConfigPanelProps {
  config: Config;
  setConfig: React.Dispatch<React.SetStateAction<Config>>;
  onGenerate: () => void;
  isLoading: boolean;
  isApiKeySet: boolean;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig, onGenerate, isLoading, isApiKeySet }) => {
  const handleConfigChange = <K extends keyof Config,>(key: K, value: Config[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 sticky top-24">
      <h2 className="text-xl font-semibold text-white mb-2">Cấu hình</h2>
      <p className="text-xs text-slate-400 mb-6">Tuỳ chỉnh các tham số để tạo ra kịch bản mong muốn.</p>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="movieTitle" className="block text-sm font-medium text-slate-300 mb-2">Tiêu đề phim (tùy chọn)</label>
          <input
            id="movieTitle"
            type="text"
            value={config.movieTitle}
            onChange={(e) => handleConfigChange('movieTitle', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-sm text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
            placeholder="Ví dụ: Ngọn Lửa Đầu Tiên"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="sceneCount" className="block text-sm font-medium text-slate-300 mb-2">Số lượng cảnh: <span className="font-bold text-cyan-400">{config.sceneCount}</span></label>
          <input
            id="sceneCount"
            type="range"
            min="5"
            max="50"
            value={config.sceneCount}
            onChange={(e) => handleConfigChange('sceneCount', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Chế độ đa dạng</label>
          <div className="flex bg-slate-700 rounded-md p-1">
            <button 
              onClick={() => handleConfigChange('diversityMode', 'soft')}
              className={`w-1/2 py-2 text-sm rounded ${config.diversityMode === 'soft' ? 'bg-cyan-500 text-white font-semibold' : 'text-slate-300 hover:bg-slate-600'} transition-colors`}
              disabled={isLoading}
            >
              Mềm
            </button>
            <button 
              onClick={() => handleConfigChange('diversityMode', 'strict')}
              className={`w-1/2 py-2 text-sm rounded ${config.diversityMode === 'strict' ? 'bg-cyan-500 text-white font-semibold' : 'text-slate-300 hover:bg-slate-600'} transition-colors`}
              disabled={isLoading}
            >
              Nghiêm ngặt
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="minWords" className="block text-sm font-medium text-slate-300 mb-2">Từ tối thiểu / prompt: <span className="font-bold text-cyan-400">{config.minWords}</span></label>
          <input
            id="minWords"
            type="range"
            min="10"
            max="50"
            value={config.minWords}
            onChange={(e) => handleConfigChange('minWords', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="maxWords" className="block text-sm font-medium text-slate-300 mb-2">Từ tối đa / prompt: <span className="font-bold text-cyan-400">{config.maxWords}</span></label>
          <input
            id="maxWords"
            type="range"
            min="60"
            max="120"
            value={config.maxWords}
            onChange={(e) => handleConfigChange('maxWords', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            disabled={isLoading}
          />
        </div>
      </div>
      
      <button
        onClick={onGenerate}
        disabled={isLoading || !isApiKeySet}
        className="w-full mt-8 py-3 px-4 inline-flex items-center justify-center gap-2 rounded-md border border-transparent font-semibold bg-cyan-500 text-white hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        aria-disabled={isLoading || !isApiKeySet}
      >
        {isLoading ? 'Đang tạo...' : <><SparklesIcon /> Tạo ý tưởng</>}
      </button>
      {!isApiKeySet && (
          <p className="text-xs text-amber-400 text-center mt-3">
              Vui lòng nhập API Key ở trên để bắt đầu.
          </p>
      )}
    </div>
  );
};

export default ConfigPanel;