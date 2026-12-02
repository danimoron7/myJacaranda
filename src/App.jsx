import Layout from './components/Layout';
import { AuthProvider } from './context/AuthProvider';
import { NoticesProvider } from './context/NoticesProvider';


export default function App() {
  return (
    <AuthProvider>
      <NoticesProvider>
        <Layout />
      </NoticesProvider>
    </AuthProvider>
  );
}
