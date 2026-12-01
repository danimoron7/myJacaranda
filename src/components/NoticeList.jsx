import { useContext } from 'react';
import NoticeItem from './NoticeItem';
import { NoticesContext } from '../context/NoticesContext';

// Usa notices para pintar la lista; markAsRead solo lo reenvía.
export default function NoticeList() {

  const { notices } = useContext(NoticesContext);

  return (
    <article className="card">
      <h2 className="card__title">Avisos</h2>
      <ul className="notices">
        {notices.map((notice) => (
          <NoticeItem key={notice.id} notice={notice} />
        ))}
      </ul>
    </article>
  );
}
