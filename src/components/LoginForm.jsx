import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function LoginForm() {
  //const { login } = useContext(AuthContext);
  const { login } = useAuth();

  // Estado local: lo que se teclea no le interesa a nadie más
  const [name, setName] = useState('');
  const [role, setRole] = useState('alumno');
  const [group, setGroup] = useState('1.º DAW');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === '') return;
    login(name.trim(), role, group);
  };

  return (
    <form className="card login" onSubmit={handleSubmit}>
      <h2 className="card__title">Iniciar sesión</h2>
      <p className="card__text">Entra para ver tus avisos y tu menú.</p>

      <label className="field">
        <span className="field__label">Nombre</span>
        <input
          className="field__input"
          type="text"
          placeholder="Ej.: Lucía García"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="field">
        <span className="field__label">Rol</span>
        <select className="field__input" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="alumno">Alumno/a</option>
          <option value="profesor">Profesor/a</option>
        </select>
      </label>

      <label className="field">
        <span className="field__label">Grupo</span>
        <select className="field__input" value={group} onChange={(e) => setGroup(e.target.value)}>
          <option value="1.º DAW">1.º DAW</option>
          <option value="2.º DAW">2.º DAW</option>
        </select>
      </label>

      <button className="btn btn--primary" type="submit" disabled={name.trim() === ''}>
        Entrar
      </button>
    </form>
  );
}
