import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const DatesContext = createContext(null);

export function DatesProvider({ children }) {
  const [dates, setDates] = useLocalStorage('flora_dates_v1', []);
  const addDate = (entry) => setDates(prev => [...prev, { ...entry, id: crypto.randomUUID() }]);
  const removeDate = (id) => setDates(prev => prev.filter(d => d.id !== id));
  return (
    <DatesContext.Provider value={{ dates, addDate, removeDate, setDates }}>
      {children}
    </DatesContext.Provider>
  );
}

export function useDates() {
  const ctx = useContext(DatesContext);
  if (!ctx) throw new Error('useDates must be inside DatesProvider');
  return ctx;
}