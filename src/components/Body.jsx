import Sidebar from './Sidebar';
import MainContent from './MainContent';

// Intermediario puro.
// Experimento de la fase 4: quita user={user} en <Sidebar /> y observa que
// el menú desaparece sin ningún error en la consola.
export default function Body() {
  return (
    <div className="body">
      <Sidebar />
      <MainContent />
    </div>
  );
}
