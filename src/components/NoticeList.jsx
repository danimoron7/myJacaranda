import NoticeItem from './NoticeItem';
import { useNotices } from '../hooks/useNotices';

// Usa notices para pintar la lista; markAsRead solo lo reenvía.
export default function NoticeList() {

  // const { notices } = useContext(NoticesContext);
  const { notices } = useNotices();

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
