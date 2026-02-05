import React, { useEffect, useState } from 'react';
import { SermonService } from '../services/supabaseService';
import { BibleBook } from '../types';
import { useNavigate } from 'react-router-dom';

export const ScriptureIndex: React.FC = () => {
  const [books, setBooks] = useState<BibleBook[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    SermonService.getBibleBooks().then(setBooks);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center p-4 justify-between">
          <div onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-start cursor-pointer transition-opacity hover:opacity-70">
            <span className="material-symbols-outlined text-2xl text-text-main">arrow_back</span>
          </div>
          <h2 className="text-text-main text-[17px] font-semibold tracking-tight text-center flex-1 pr-10">Scripture Index</h2>
        </div>
        <div className="px-4 pb-4">
          <div className="flex p-1 bg-gray-100 rounded-lg">
            <button className="flex-1 py-1.5 px-3 rounded-[0.25rem] text-sm font-semibold shadow-sm bg-white text-text-main transition-all">Old Testament</button>
            <button className="flex-1 py-1.5 px-3 rounded-[0.25rem] text-sm font-medium text-gray-500 hover:text-text-main transition-all">New Testament</button>
          </div>
        </div>
        <div className="px-4 pb-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-gray-400 text-[20px]">search</span>
            </div>
            <input className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-gray-50 text-text-main placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary/20 focus:bg-white transition-all text-[15px]" placeholder="Search for a book..." type="text"/>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-6 py-6 pb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Old Testament</h3>
          <p className="text-2xl font-serif text-text-main font-light tracking-tight">39 Books</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 px-6 font-sans">
          {books.map((book) => (
            <div key={book.name} className="group flex items-baseline justify-between py-3 border-b border-gray-100 hover:pl-1 transition-all cursor-pointer">
              <span className="text-[15px] font-medium text-text-main group-hover:text-primary transition-colors">{book.korName}</span>
              <span className="text-xs text-gray-400 font-normal ml-2">({book.count})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};