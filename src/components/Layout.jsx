import Header from './Header';
import Body from './Body';
import Footer from './Footer';

// Intermediario puro: no usa ninguna prop, solo las reparte.
export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <Body />
      {/* Ampliación de la fase 3: el Footer también recibe unreadCount */}
      <Footer />
    </div>
  );
}
