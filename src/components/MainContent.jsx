import LoginForm from './LoginForm';
import Dashboard from './Dashboard';
import { useAuth } from '../hooks/useAuth';

// Usa user para decidir qué vista pintar; login, notices y markAsRead solo los reenvía.
export default function MainContent() {
  // const { user } = useContext(AuthContext);
  const { user } = useAuth();



  return (
    <main className="main">
      {user ? (
        <Dashboard />
      ) : (
        <LoginForm />
      )}
    </main>
  );
}
