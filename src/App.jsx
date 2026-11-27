import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import ProductList from './components/ProductList.jsx';
import AuthForm from './components/AuthForm.jsx';
import RequestForm from './components/RequestForm.jsx';
import {
  auth,
  firebaseReady,
  firebaseError,
  useEmulators
} from './lib/firebase.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(firebaseReady);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (!auth) return undefined;
    // Observa la sesión y cancela la suscripción cuando se desmonta el componente.
    return onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    }, error => {
      setAuthError(firebaseError(error));
      setLoading(false);
    });
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
          <a className="brand" href="#inicio">TechStore<span className="brand-dot">.</span></a>
          <nav aria-label="Navegación principal" className="d-flex flex-wrap gap-3">
            <a href="#catalogo">Catálogo</a><a href="#cuenta">Mi cuenta</a><a href="#solicitud">Solicitudes</a>
          </nav>
        </div>
      </header>
      <main id="inicio" className="container pb-5">
        <div className="hero mt-4 p-4 p-md-5 rounded-4">
          <p className="eyebrow text-white-50">Proyecto académico · React y Firebase</p>
          <h1 className="display-5 fw-bold">Tecnología a tu alcance</h1>
          <p className="lead mb-0">Explora el catálogo y envía tus consultas desde la web o Android.</p>
        </div>
        {!firebaseReady && <div className="alert alert-warning mt-3" role="status">Modo demostración: falta configurar Firebase en .env.local. El catálogo y las validaciones están disponibles.</div>}
        {authError && <div className="alert alert-danger mt-3" role="alert">{authError}</div>}
                {useEmulators && (
          <div className="alert alert-info mt-3" role="status">
            Modo emulador local: Authentication, Firestore
            y Storage funcionan mediante Firebase Emulator Suite.
          </div>
        )}
        <ProductList />
        <AuthForm user={user} loading={loading} />
        {/* Al cambiar de cuenta, se reinicia el formulario y no se mezclan datos de usuarios. */}
        <RequestForm key={user?.uid || 'guest'} user={user} />
      </main>
      <footer className="site-footer py-4"><div className="container small">TechStore · Aplicación académica. Productos y precios ficticios.</div></footer>
    </>
  );
}
