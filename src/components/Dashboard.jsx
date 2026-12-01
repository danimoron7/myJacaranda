import WelcomeCard from './WelcomeCard';
import NoticeList from './NoticeList';

// Intermediario puro: reparte user a WelcomeCard y los avisos a NoticeList.
export default function Dashboard() {
  return (
    <section className="dashboard">
      <WelcomeCard />
      <NoticeList />
    </section>
  );
}
