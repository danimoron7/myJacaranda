import NoticeBell from './NoticeBell';
import UserMenu from './UserMenu';
import { useAuth } from '../hooks/useAuth';

// Intermediario puro.
export default function Toolbar() {
 // const {user} = useContext(AuthContext);
  const { user } = useAuth();

  
  return (
    <div className="toolbar">
      {user && <NoticeBell />}
      <UserMenu />
    </div>
  );
}
