import { useContext } from 'react';
import Avatar from './Avatar';
import { AuthContext } from '../context/AuthContext';

export default function WelcomeCard() {

  const { user } = useContext(AuthContext);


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
