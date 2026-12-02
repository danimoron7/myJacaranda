import { useState, useMemo, useCallback } from 'react';
import { NoticesContext } from './NoticesContext';

const initialNotices = [
  { id: 1, title: 'Entrega del proyecto de DWEC', date: '28/11', read: false },
  { id: 2, title: 'Simulacro de evacuación el jueves', date: '27/11', read: false },
  { id: 3, title: 'Nuevo horario de tutorías', date: '20/11', read: true },
];

export function NoticesProvider({ children }) {
  const [notices, setNotices] = useState(initialNotices);
  const markAsRead = useCallback((id) =>
    setNotices((prev) => prev.map((n) =>
      n.id === id ? { ...n, read: true } : n)), []);
  const unreadCount = notices.filter((n) => !n.read).length;
  const value = useMemo(
    () => ({ notices, markAsRead, unreadCount }),
    [notices, markAsRead, unreadCount]);
  return (
    <NoticesContext value={value}>
      {children}
    </NoticesContext>
  );
}