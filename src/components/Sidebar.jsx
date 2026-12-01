import { useContext } from 'react';
import SidebarMenu from './SidebarMenu';
import { AuthContext } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <aside className="sidebar">
      <p className="sidebar__title">Menú</p>
      <SidebarMenu />
    </aside>
  );
}
