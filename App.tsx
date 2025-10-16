import React, { useState, useCallback } from 'react';
import { type Config, type GenerationResult } from './types';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import ResultDisplay from './components/ResultDisplay';
import { generateCinematicConcept } from './services/geminiService';
import ApiKeyPanel from './components/ApiKeyPanel';

const App: React.FC = () => {
  const [config, setConfig] = useState<Config>({
    movieTitle: '',
    sceneCount: 30,
    diversityMode: 'soft',
    minWords: 20,
    maxWords: 80,
  });
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string | null>(() => localStorage.getItem('gemini-api-key'));

  const handleSaveApiKey = (key: string) => {
    localStorage.setItem('gemini-api-key', key);
    setApiKey(key);
  };

  const handleGenerate = useCallback(async () => {
    if (!apiKey) {
      setError("Vui lòng nhập API Key của bạn trước khi tạo.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const generatedResult = await generateCinematicConcept(config, apiKey);
      setResult(generatedResult);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.');
    } finally {
      setIsLoading(false);
    }
  }, [config, apiKey]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200">
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        {!apiKey && <ApiKeyPanel onSave={handleSaveApiKey} />}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <ConfigPanel 
              config={config} 
              setConfig={setConfig} 
              onGenerate={handleGenerate}
              isLoading={isLoading}
              isApiKeySet={!!apiKey}
            />
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            <ResultDisplay 
              result={result} 
              isLoading={isLoading} 
              error={error} 
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 mt-8 text-sm text-slate-500">
        <p>Tạo bởi Nguyễn Bình Minh. Được thiết kế cho kỹ thuật prompt phim.</p>
      </footer>
    </div>
  );
};

export default App;