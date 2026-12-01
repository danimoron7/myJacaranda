import Brand from './Brand';
import Toolbar from './Toolbar';

// Intermediario puro: recibe user, logout y unreadCount solo para pasarlos a Toolbar.
export default function Header() {
  return (
    <header className="header">
      <Brand />
      <Toolbar />
    </header>
  );
}
