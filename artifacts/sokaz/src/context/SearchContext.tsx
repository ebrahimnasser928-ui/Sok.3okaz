import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchHistory: string[];
  addToHistory: (q: string) => void;
  clearHistory: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sokaz_search_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('sokaz_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const addToHistory = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchHistory(prev => {
      const filtered = prev.filter(h => h.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 8);
    });
  };

  const clearHistory = () => setSearchHistory([]);

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery, searchHistory, addToHistory, clearHistory }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
}
