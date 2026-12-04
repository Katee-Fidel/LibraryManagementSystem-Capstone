import { createContext, useContext, useState, useCallback } from 'react';
import api from '../api/client';
import { useAuth } from './AuthContext';

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) return;
    const res = await api.get('/reading-list');
    setItems(res.data);
  }, [user]);

  const add = async (bookId) => {
    await api.post('/reading-list', { bookId });
    await refresh();
  };

  const remove = async (bookId) => {
    await api.delete(`/reading-list/${bookId}`);
    await refresh();
  };

  const has = (bookId) => items.some((i) => i.bookId === bookId || i.book?.id === bookId);

  return (
    <ReadingListContext.Provider value={{ items, refresh, add, remove, has }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export const useReadingList = () => useContext(ReadingListContext);
