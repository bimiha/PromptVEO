import React from 'react';
import { PrehistoricFilmLogo } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col items-center gap-3">
        <PrehistoricFilmLogo className="h-14 w-14 text-cyan-400" />
        <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-cyan-400 tracking-tight">
            Tạo Prompt Phim Tiền Sử
            </h1>
            <p className="text-sm md:text-base text-slate-400 mt-1">
            Trợ lý chuyên gia để tạo prompt Veo theo phong cách tài liệu.
            </p>
        </div>
      </div>
    </header>
  );
};

export default Header;