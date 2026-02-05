import { createClient } from '@supabase/supabase-js';
import { mockSermons, mockSeries, mockBibleBooks } from './mockData';
import { Sermon, Series, BibleBook } from '../types';

// Initialize Supabase client
// Using the provided credentials directly as requested
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://tfbugnpravssayveerki.supabase.co';
const supabaseKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmYnVnbnByYXZzc2F5dmVlcmtpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkxODIxMTAsImV4cCI6MjA4NDc1ODExMH0.OQ4g550oy3dZin_ge-TYwnvafsfDYxUdxPwEL2dg_Mw';

const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

// Helpers to map DB snake_case to TypeScript camelCase
const mapSermon = (data: any): Sermon => ({
  id: data.id,
  title: data.title,
  scripture: data.scripture,
  date: data.date, 
  series: data.series,
  thumbnailUrl: data.thumbnail_url || data.thumbnailUrl, // Fallback for camelCase in DB
  duration: data.duration,
  description: data.description,
  tags: data.tags,
  audioUrl: data.audio_url || data.audioUrl,
  isNew: data.is_new || data.isNew,
});

const mapSeries = (data: any): Series => ({
  id: data.id,
  title: data.title,
  sermonCount: data.sermon_count || data.sermonCount,
  thumbnailUrl: data.thumbnail_url || data.thumbnailUrl,
  status: data.status,
});

const mapBibleBook = (data: any): BibleBook => ({
  name: data.name,
  korName: data.kor_name || data.korName,
  count: data.count,
  testament: data.testament,
});

export const SermonService = {
  getLatestSermons: async (): Promise<Sermon[]> => {
    if (!supabase) {
        console.warn('Supabase not configured. Using mock data.');
        return new Promise((resolve) => setTimeout(() => resolve(mockSermons), 500));
    }

    try {
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      return data ? data.map(mapSermon) : [];
    } catch (e) {
      console.error('Supabase fetch error:', e);
      return mockSermons;
    }
  },

  getSeries: async (): Promise<Series[]> => {
    if (!supabase) {
        return new Promise((resolve) => setTimeout(() => resolve(mockSeries), 500));
    }

    try {
      const { data, error } = await supabase
        .from('series')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      return data ? data.map(mapSeries) : [];
    } catch (e) {
      console.error('Supabase fetch error:', e);
      return mockSeries;
    }
  },

  getBibleBooks: async (): Promise<BibleBook[]> => {
     if (!supabase) {
        return new Promise((resolve) => setTimeout(() => resolve(mockBibleBooks), 500));
    }

    try {
      const { data, error } = await supabase
        .from('bible_books')
        .select('*')
        .order('id', { ascending: true }); 

      if (error) throw error;
      return data ? data.map(mapBibleBook) : [];
    } catch (e) {
      console.error('Supabase fetch error:', e);
      return mockBibleBooks;
    }
  },

  getSermonById: async (id: string): Promise<Sermon | undefined> => {
      if (!supabase) {
          return new Promise((resolve) => setTimeout(() => resolve(mockSermons.find(s => s.id === id)), 300));
      }

      try {
        const { data, error } = await supabase
          .from('sermons')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        return data ? mapSermon(data) : undefined;
      } catch (e) {
        console.error('Supabase fetch error:', e);
        // Fallback to mock only if exact ID match found in mock
        return mockSermons.find(s => s.id === id);
      }
  }
};