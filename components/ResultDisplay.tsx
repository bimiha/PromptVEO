
import React, { useState } from 'react';
import { type GenerationResult, type Scene } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { CopyIcon, DownloadIcon, CheckIcon } from './icons';

interface ResultDisplayProps {
  result: GenerationResult | null;
  isLoading: boolean;
  error: string | null;
}

const WelcomeMessage: React.FC = () => (
    <div className="text-center p-8 bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-700">
        <h2 className="text-2xl font-semibold text-white mb-2">Chào mừng, Kỹ sư Prompt!</h2>
        <p className="text-slate-400">Cấu hình phim tài liệu của bạn ở bên trái và nhấp vào "Tạo ý tưởng" để bắt đầu.</p>
        <p className="text-slate-400 mt-2">AI sẽ tạo ra một chủ đề, kịch bản phân cảnh chi tiết và các prompt Veo sẵn sàng sử dụng.</p>
    </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
        <h3 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-400/30 pb-2 mb-4">{title}</h3>
        {children}
    </div>
);

const JsonPromptViewer: React.FC<{ jsonString: string }> = ({ jsonString }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(jsonString);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative bg-slate-950/70 rounded-md h-full">
            <button
                onClick={handleCopy}
                className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
                aria-label="Sao chép JSON"
            >
                {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
            <pre className="text-xs p-3 overflow-x-auto text-slate-300 h-full">
                <code>{jsonString}</code>
            </pre>
        </div>
    );
};

const PromptList: React.FC<{ prompts: string[] }> = ({ prompts }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        navigator.clipboard.writeText(prompts.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const text = prompts.join('\n');
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'veo3_prompts.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="relative bg-slate-950/50 p-4 rounded-lg border border-slate-700">
            <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={handleCopy} className="p-2 rounded-md bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors" aria-label="Sao chép prompts">
                    {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
                <button onClick={handleDownload} className="p-2 rounded-md bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors" aria-label="Tải xuống prompts">
                    <DownloadIcon />
                </button>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-slate-300 font-mono">
                {prompts.map((prompt, index) => (
                    <p key={index} className="whitespace-pre-wrap break-words my-1">{prompt}</p>
                ))}
            </div>
        </div>
    );
};


const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error }) => {
  if (isLoading) {
    return <div className="flex flex-col items-center justify-center h-full min-h-[300px]"><LoadingSpinner /><p className="mt-4 text-slate-400">Đang tạo ý tưởng phim...</p></div>;
  }

  if (error) {
    return <div className="text-center p-8 bg-red-900/20 text-red-300 rounded-lg border border-red-500/50">
        <h3 className="font-bold text-lg">Tạo thất bại</h3>
        <p className="mt-2 text-sm">{error}</p>
    </div>;
  }

  if (!result) {
    return <WelcomeMessage />;
  }
  
  return (
    <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
        <Section title="Chủ đề / Ý tưởng Series">
            <p className="text-slate-300 leading-relaxed">{result.topic}</p>
        </Section>
        
        <Section title="Kịch bản phân cảnh">
             <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {result.storyboard.map((scene, index) => (
                    <div key={index} className="bg-slate-900/50 p-4 rounded-md border border-slate-700">
                        <h4 className="font-semibold text-cyan-400 mb-3">{scene.title}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h5 className="font-semibold text-slate-300 mb-2 text-sm">Chi tiết kịch bản</h5>
                                <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                                    {scene.details.map((detail, i) => <li key={i}>{detail}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-slate-300 mb-2 text-sm">Prompt JSON</h5>
                                <JsonPromptViewer jsonString={scene.jsonPrompt} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>

        <Section title="Prompt Video cho Veo3">
            <PromptList prompts={result.prompts} />
        </Section>
    </div>
  );
};

export default ResultDisplay;
