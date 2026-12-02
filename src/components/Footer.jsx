import { useContext } from "react";
import { NoticesContext } from "../context/NoticesContext";
import { useAuth } from "../hooks/useAuth";

export default function Footer() {

  // const { user } = useContext(AuthContext);
  const { user } = useAuth();

  const { unreadCount } = useContext(NoticesContext);


  return (
    <footer className="footer">
      <span>IES Jacarandá · Brenes</span>
      {user ? (
        <span className="footer__session">
          Sesión iniciada como {user.name} ({user.role})
          {/* Ampliación de la fase 3 */}
          {' · '}
          {unreadCount === 1 ? '1 aviso sin leer' : `${unreadCount} avisos sin leer`}
        </span>
      ) : (
        <span className="footer__session">Sin sesión</span>
      )}
    </footer>
  );
}
