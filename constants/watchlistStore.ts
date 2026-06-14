import { useState, useEffect } from 'react';

let watchlistIds: number[] = [];
const listeners = new Set<() => void>();

export const getWatchlistIds = () => [...watchlistIds];

export const toggleWatchlist = (id: number) => {
  if (watchlistIds.includes(id)) {
    watchlistIds = watchlistIds.filter(item => item !== id);
  } else {
    watchlistIds.push(id);
  }
  listeners.forEach(listener => listener());
};

export const useWatchlist = () => {
  const [ids, setIds] = useState<number[]>(watchlistIds);

  useEffect(() => {
    const handleChange = () => {
      setIds([...watchlistIds]);
    };
    listeners.add(handleChange);
    return () => {
      listeners.delete(handleChange);
    };
  }, []);

  return ids;
};
