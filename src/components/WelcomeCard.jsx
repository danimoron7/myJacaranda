import Avatar from './Avatar';
import { useAuth } from '../hooks/useAuth';

export default function WelcomeCard() {

  //const { user } = useContext(AuthContext);
  const { user } = useAuth();


  const firstName = user.name.split(' ')[0];

  return (
    <article className="card welcome">
      <Avatar name={user.name} big />
      <div>
        <h2 className="card__title">Hola, {firstName}</h2>
        <p className="card__text">
          Has entrado como <strong>{user.role}</strong> del grupo <strong>{user.group}</strong>.
        </p>
      </div>
    </article>
  );
}
