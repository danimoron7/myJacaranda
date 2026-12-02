import { useAuth } from '../hooks/useAuth';
import SidebarMenu from './SidebarMenu';

export default function Sidebar() {
  // const { user } = useContext(AuthContext);
  const { user } = useAuth();


  if (!user) return null;

  return (
    <aside className="sidebar">
      <p className="sidebar__title">Menú</p>
      <SidebarMenu />
    </aside>
  );
}
