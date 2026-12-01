import { useContext } from "react";
import { NoticesContext } from "../context/NoticesContext";

export default function NoticeItem({ notice }) {

  const { markAsRead } = useContext(NoticesContext);

  return (
    <li className={notice.read ? 'notice notice--read' : 'notice'}>
      <div>
        <p className="notice__title">{notice.title}</p>
        <p className="notice__date">{notice.date}</p>
      </div>
      {notice.read ? (
        <span className="notice__status">Leído</span>
      ) : (
        <button className="btn btn--small" onClick={() => markAsRead(notice.id)}>
          Marcar como leído
        </button>
      )}
    </li>
  );
}
