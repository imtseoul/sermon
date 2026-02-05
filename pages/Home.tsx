import React, { useEffect, useState } from 'react';
import { SermonService } from '../services/supabaseService';
import { Sermon, Series } from '../types';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    SermonService.getLatestSermons().then(setSermons);
    SermonService.getSeries().then(setSeries);
  }, []);

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-gray-100">
        <div className="flex items-center justify-between h-12 mb-2">
          <button className="flex items-center justify-center p-2 -ml-2 text-text-main hover:bg-gray-50 rounded-full transition-colors">
            <span className="material-symbols-outlined text-[28px]">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <button className="flex items-center justify-center p-2 text-text-main hover:bg-gray-50 rounded-full transition-colors">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
            </button>
            <button className="flex items-center justify-center p-2 -mr-2 text-text-main hover:bg-gray-50 rounded-full transition-colors">
              <span className="material-symbols-outlined text-[24px]">account_circle</span>
            </button>
          </div>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-main mb-4 leading-tight">
          송태근 목사<br />
          <span className="text-primary">설교 아카이브</span>
        </h1>
        {/* Search Bar */}
        <div className="relative w-full mb-2">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-sub">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            className="block w-full p-3 pl-10 text-sm text-text-main bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-primary focus:bg-white placeholder-text-sub/70 transition-all"
            placeholder="설교 제목, 본문, 시리즈 검색..."
          />
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="sticky top-[168px] z-40 bg-white border-b border-gray-100">
        <div className="flex gap-4 px-4 overflow-x-auto hide-scrollbar py-3">
          <button className="flex-shrink-0 px-4 py-2 bg-text-main text-white text-sm font-semibold rounded-full shadow-sm">
            전체 설교
          </button>
          <button onClick={() => navigate('/scripture')} className="flex-shrink-0 px-4 py-2 bg-white border border-gray-200 text-text-main text-sm font-medium rounded-full whitespace-nowrap">
            성경별
          </button>
          <button onClick={() => navigate('/series')} className="flex-shrink-0 px-4 py-2 bg-white border border-gray-200 text-text-main text-sm font-medium rounded-full whitespace-nowrap">
            시리즈별
          </button>
          <button className="flex-shrink-0 px-4 py-2 bg-white border border-gray-200 text-text-main text-sm font-medium rounded-full whitespace-nowrap">
            주제별
          </button>
        </div>
      </div>

      <main className="px-4">
        {/* Latest Sermons Section */}
        <section className="mt-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-text-main">최신 설교</h2>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/sermons')}} className="text-xs font-medium text-primary hover:text-primary-dark flex items-center gap-0.5">
              더보기 <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {sermons.slice(0, 3).map((sermon) => (
              <div 
                key={sermon.id} 
                onClick={() => navigate(`/sermon/${sermon.id}`)}
                className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-row h-28 cursor-pointer"
              >
                <div className="w-28 h-full bg-gray-200 relative flex-shrink-0">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${sermon.thumbnailUrl}')` }}></div>
                  <div className="absolute inset-0 bg-black/10"></div>
                  {sermon.isNew && (
                    <div className="absolute top-1 left-1 bg-black/60 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded font-medium">NEW</div>
                  )}
                </div>
                <div className="p-3 flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <h3 className="text-sm font-bold text-text-main line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
                      {sermon.title}
                    </h3>
                    <p className="text-xs text-text-sub truncate">{sermon.scripture}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100 truncate max-w-[120px]">
                      {sermon.series}
                    </span>
                    <span className="text-[10px] text-gray-400">{sermon.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Series Highlights Section */}
        <section className="mt-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text-main">시리즈 하이라이트</h2>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/series')}} className="text-xs font-medium text-primary hover:text-primary-dark flex items-center gap-0.5">
              전체보기 <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </a>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 snap-x">
            {series.slice(0, 3).map((item) => (
              <div key={item.id} className="snap-start shrink-0 w-[240px] group cursor-pointer">
                <div className="w-full aspect-[4/3] rounded-xl bg-gray-200 overflow-hidden relative mb-3 shadow-md">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${item.thumbnailUrl}')` }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    {item.status && (
                      <span className="inline-block px-2 py-0.5 rounded bg-primary/90 text-[10px] font-bold mb-1">
                        {item.status === 'Ongoing' ? '진행중' : item.status}
                      </span>
                    )}
                    <h3 className="text-base font-bold leading-tight">{item.title}</h3>
                    <p className="text-xs text-gray-200 mt-0.5">총 {item.sermonCount}편</p>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/40 p-1.5 rounded-full backdrop-blur-sm">
                    <span className="material-symbols-outlined text-white block text-[16px]">bookmark_border</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};