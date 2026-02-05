import React, { useEffect, useState } from 'react';
import { SermonService } from '../services/supabaseService';
import { Series } from '../types';
import { useNavigate } from 'react-router-dom';

export const SeriesIndex: React.FC = () => {
  const [seriesList, setSeriesList] = useState<Series[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    SermonService.getSeries().then(data => {
        setSeriesList(data);
    });
  }, []);

  return (
    <div className="bg-[#f5f6f8] min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-[#f5f6f8]/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-200 transition-colors -ml-2 text-text-main">
                <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-lg font-bold tracking-tight text-center flex-1 text-text-main">Series</h1>
            <div className="w-10 h-10 flex items-center justify-center -mr-2">
                <button className="text-gray-500 hover:text-primary">
                    <span className="material-symbols-outlined">tune</span>
                </button>
            </div>
        </header>

        <main className="flex-1 w-full max-w-md mx-auto pb-24">
            <div className="px-4 py-4 sticky top-[64px] z-20 bg-[#f5f6f8]">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors">search</span>
                    </div>
                    <input className="block w-full pl-10 pr-3 py-3 rounded-xl border-none bg-white shadow-sm ring-1 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-sm text-text-main" placeholder="Search series..." type="text" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 px-4 pb-6">
                {seriesList.map((series, idx) => (
                    <article key={`${series.id}-${idx}`} className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group">
                        <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${series.thumbnailUrl}')` }}></div>
                        </div>
                        <div className="p-3 flex flex-col flex-1">
                            <h3 className="text-sm font-semibold text-text-main leading-tight line-clamp-2 mb-1">{series.title}</h3>
                            <div className="mt-auto flex items-center gap-1 text-xs text-gray-500">
                                <span className="material-symbols-outlined text-[16px]">library_books</span>
                                <span>{series.sermonCount} Sermons</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    </div>
  );
};