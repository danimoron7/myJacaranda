import { useContext } from 'react';
import Avatar from './Avatar';
import { AuthContext } from '../context/AuthContext';

export default function UserMenu() {
  const {user, logout} = useContext(AuthContext);

  if (!user) {
    return (
      <div className="user-menu">
        <span className="user-menu__guest">No has iniciado sesión</span>
      </div>
    );
  }

  return (
    <div className="user-menu">
      <Avatar name={user.name} />
      <div className="user-menu__info">
        <span className="user-menu__name">{user.name}</span>
        <span className="user-menu__role">
          {user.role} · {user.group}
        </span>
      </div>
      <button className="btn btn--ghost" onClick={logout}>
        Salir
      </button>
    </div>
  );
}
