import { useContext } from "react";
import { NoticesContext } from "../context/NoticesContext";

export default function NoticeBell() {

  const { unreadCount } = useContext(NoticesContext)

  return (
    <div className="notice-bell" title={`${unreadCount} avisos sin leer`}>
      <span className="notice-bell__icon" aria-hidden="true">🔔</span>
      {unreadCount > 0 && (
        // key: al cambiar el número, React vuelve a montar el globo y se repite la animación
        <span key={unreadCount} className="notice-bell__badge">
          {unreadCount}
        </span>
      )}
    </div>
  );
}
