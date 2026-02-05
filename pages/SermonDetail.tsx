import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SermonService } from '../services/supabaseService';
import { Sermon } from '../types';

export const SermonDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sermon, setSermon] = useState<Sermon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setLoading(true);
      SermonService.getSermonById(id).then(data => {
          if (data) setSermon(data);
          setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

  if (!sermon) {
    return (
      <div className="flex flex-col items-center justify-center h-screen px-4">
        <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">error_outline</span>
        <p className="text-gray-500">Sermon not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-primary font-medium hover:underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-white/95 backdrop-blur-md border-b border-gray-100">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 -ml-2 rounded-full text-text-main hover:bg-gray-100 transition-colors">
                <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </button>
            <div className="flex gap-2">
                <button className="flex items-center justify-center p-2 rounded-full text-text-main hover:bg-gray-100 transition-colors">
                    <span className="material-symbols-outlined text-2xl">ios_share</span>
                </button>
            </div>
        </header>

        <main className="flex-1 w-full max-w-lg mx-auto pb-12">
            <div className="w-full bg-black sticky top-[60px] lg:static z-40">
                <div className="relative w-full aspect-video bg-gray-900 flex items-center justify-center group cursor-pointer overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-cover bg-center opacity-90 transition-opacity group-hover:opacity-80" style={{ backgroundImage: `url('${sermon.thumbnailUrl}')` }}></div>
                    <button className="relative z-10 w-16 h-11 bg-[#FF0000] rounded-xl flex items-center justify-center shadow-lg hover:bg-[#CC0000] transition-colors duration-200">
                        <span className="material-symbols-outlined text-white text-4xl fill-1">play_arrow</span>
                    </button>
                </div>
            </div>

            <div className="px-5 pt-6 bg-white relative z-30">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold leading-tight text-text-main mb-2 tracking-tight">
                        {sermon.title}
                    </h1>
                    <div className="flex items-center gap-1.5 mb-3">
                        <span className="material-symbols-outlined text-[1.1rem] text-primary">menu_book</span>
                        <span className="text-base font-medium text-gray-700">{sermon.scripture}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-3 text-sm">
                        <div className="inline-flex items-center px-2.5 py-1 rounded bg-gray-100 text-primary font-semibold text-xs tracking-wide uppercase">
                            {sermon.series?.split('#')[0] || 'Sermon'}
                        </div>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">{sermon.date}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                    {sermon.tags?.map(tag => (
                        <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-full border border-gray-200 bg-white text-gray-600 text-xs font-medium">
                            #{tag}
                        </span>
                    ))}
                    {(!sermon.tags || sermon.tags.length === 0) && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-gray-200 bg-white text-gray-600 text-xs font-medium">#WordOfGod</span>
                    )}
                </div>

                <div className="flex flex-col gap-3 mb-8">
                    <a href="#" className="group flex items-center justify-center w-full bg-white border border-gray-300 hover:border-blue-400 text-gray-800 font-semibold py-3.5 px-4 rounded-xl shadow-sm hover:shadow transition-all active:scale-[0.99]">
                         <span className="material-symbols-outlined text-primary mr-2">description</span>
                        자막 보기
                        <span className="ml-2 text-xs text-gray-400 font-normal group-hover:text-blue-500 transition-colors">(Transcript)</span>
                    </a>
                    <div className="flex gap-3">
                        <button className="flex-1 flex items-center justify-center bg-gray-50 border border-transparent text-primary font-medium py-3 px-4 rounded-xl hover:bg-blue-50 transition-colors">
                            <span className="material-symbols-outlined mr-2">headphones</span>
                            Audio
                        </button>
                        <button className="flex-1 flex items-center justify-center bg-gray-50 border border-transparent text-gray-600 font-medium py-3 px-4 rounded-xl hover:bg-gray-100 transition-colors">
                            <span className="material-symbols-outlined mr-2">bookmark_border</span>
                            Save
                        </button>
                    </div>
                </div>

                <div className="mb-10 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                    <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">auto_awesome</span>
                        <h3 className="font-semibold text-sm text-text-main uppercase tracking-wide">AI Summary</h3>
                    </div>
                    <div className="p-5">
                        <p className="text-[15px] leading-relaxed text-gray-600">
                            {sermon.description || "No summary available for this sermon."}
                        </p>
                        {sermon.description && (
                            <div className="mt-4 flex justify-end">
                                <button className="text-xs font-semibold text-primary hover:opacity-80 flex items-center gap-1 transition-colors">
                                    Read Full Summary <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
};