import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, firebaseError } from '../lib/firebase.js';

export default function AuthForm({ user, loading }) {
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!auth || busy) return;
    setError('');
    setBusy(true);
    try {
      if (register) await createUserWithEmailAndPassword(auth, email.trim(), password);
      else await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch (err) { setError(firebaseError(err)); }
    finally { setBusy(false); }
  }

  async function handleLogout() {
    setError('');
    setBusy(true);
    try { await signOut(auth); }
    catch (err) { setError(firebaseError(err)); }
    finally { setBusy(false); }
  }

  return (
    <section id="cuenta" className="section-block" aria-labelledby="auth-title">
      <p className="eyebrow">Ejercicio 3 · Firebase Authentication</p>
      <h2 id="auth-title" className="h3">Mi cuenta</h2>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {!auth ? <p className="text-secondary mb-0">Configura Firebase para habilitar el registro e inicio de sesión.</p> : loading ? <p role="status">Comprobando sesión…</p> : user ? (
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div><p className="fw-bold mb-1">Sesión iniciada</p><span className="text-break">{user.email}</span></div>
            <button type="button" className="btn btn-outline-danger" disabled={busy} onClick={handleLogout}>Cerrar sesión</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="h5">{register ? 'Crear cuenta' : 'Iniciar sesión'}</h3>
            <fieldset disabled={busy}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="auth-email">Correo electrónico</label>
                  <input className="form-control" id="auth-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="auth-password">Contraseña (mínimo 6 caracteres)</label>
                  <input className="form-control" id="auth-password" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={6} required value={password} onChange={e => setPassword(e.target.value)} />
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <button className="btn btn-primary" type="submit">{busy ? 'Procesando…' : register ? 'Registrarme' : 'Iniciar sesión'}</button>
                <button className="btn btn-outline-secondary" type="button" onClick={() => { setRegister(!register); setError(''); setPassword(''); }}>{register ? 'Ya tengo cuenta' : 'Crear una cuenta'}</button>
              </div>
            </fieldset>
          </form>
        )}
      </div></div>
    </section>
  );
}
