import React, { useState, useEffect } from 'react';
import { SermonService } from '../services/supabaseService';
import { Sermon } from '../types';
import { useNavigate } from 'react-router-dom';

export const SermonList: React.FC = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    SermonService.getLatestSermons().then(data => {
        setSermons(data);
    });
  }, []);

  // Use the most recent sermon as featured, or null if empty
  const featuredSermon = sermons.length > 0 ? sermons[0] : undefined;

  return (
    <div className="bg-[#f5f6f8] min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-[#f5f6f8]/95 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center justify-between p-4 pb-3">
          <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 text-gray-900 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Sermons</h2>
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 text-gray-900 transition-colors">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
        <div className="flex gap-3 px-4 pb-4 overflow-x-auto hide-scrollbar items-center">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white pl-4 pr-3 shadow-sm shadow-primary/30 transition-transform active:scale-95">
            <p className="text-sm font-medium leading-normal">Genesis</p>
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
          {['Series', 'Speaker', 'Date'].map(filter => (
            <button key={filter} className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-gray-200 pl-4 pr-3 hover:bg-gray-50 transition-colors active:scale-95">
              <p className="text-sm font-medium leading-normal text-gray-700">{filter}</p>
              <span className="material-symbols-outlined text-[20px] text-gray-500">keyboard_arrow_down</span>
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden p-4 space-y-6">
        <div className="flex items-center justify-between px-1">
          <p className="text-sm font-medium text-gray-500">Showing {sermons.length} sermons</p>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-900">Latest First</span>
            <label className="relative flex h-[24px] w-[44px] cursor-pointer items-center rounded-full border-none bg-primary p-0.5 justify-end">
              <div className="h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-all duration-300"></div>
            </label>
          </div>
        </div>

        {/* Featured Sermon */}
        {featuredSermon && (
          <article className="flex flex-col rounded-xl overflow-hidden bg-white shadow-sm border border-gray-200 transition-all hover:shadow-md cursor-pointer" onClick={() => navigate(`/sermon/${featuredSermon.id}`)}>
            <div className="relative w-full aspect-video">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${featuredSermon.thumbnailUrl}")` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center rounded-md bg-primary/90 backdrop-blur-sm px-2 py-1 text-xs font-medium text-white ring-1 ring-inset ring-primary/10">Latest</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20 group">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[48px]">play_circle</span>
                </div>
              </div>
            </div>
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <p className="text-primary text-sm font-medium tracking-wide">{featuredSermon.scripture}</p>
                <p className="text-gray-400 text-xs">{featuredSermon.date}</p>
              </div>
              <h3 className="text-xl font-bold leading-tight text-gray-900">{featuredSermon.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2">{featuredSermon.description || 'Sermon description not available.'}</p>
              <div className="pt-2 flex items-center gap-3">
                <button className="flex-1 h-10 bg-primary hover:bg-blue-600 text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                  Listen Now
                </button>
                <button className="size-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">bookmark</span>
                </button>
                 <button className="size-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Sermon List */}
        <div className="grid grid-cols-1 gap-4">
          {sermons.filter(s => s.id !== featuredSermon?.id).map(sermon => (
            <article key={sermon.id} className="flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[120px] transition-colors hover:border-primary/50 cursor-pointer" onClick={() => navigate(`/sermon/${sermon.id}`)}>
              <div className="w-[120px] shrink-0 bg-cover bg-center relative" style={{ backgroundImage: `url("${sermon.thumbnailUrl}")` }}>
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-[2px] px-1.5 py-0.5 rounded text-[10px] font-medium text-white">{sermon.duration || '40:00'}</div>
              </div>
              <div className="flex flex-col justify-between p-3 flex-1 min-w-0">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{sermon.series?.split(' ')[0]}</span>
                    <span className="text-[10px] text-gray-400">{sermon.date}</span>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 leading-tight line-clamp-2">{sermon.title}</h4>
                  <p className="text-xs text-gray-500 truncate">{sermon.scripture}</p>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <button className="text-xs font-medium text-gray-600 flex items-center gap-1 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    <span className="hidden sm:inline">Download</span>
                  </button>
                  <button className="size-8 rounded-full bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};