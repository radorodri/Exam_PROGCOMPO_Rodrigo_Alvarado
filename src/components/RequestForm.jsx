import { useReducer, useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { firebaseError, storage } from '../lib/firebase.js';
import { saveRequest, validateFile } from '../lib/requests.js';

export default function RequestForm({ user }) {
  const [fields, setFields] = useState({ name: '', email: user?.email || '', message: '' });
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const fileInput = useRef(null);
  const validator = useRef(null);
  const [, forceRender] = useReducer(value => value + 1, 0);
  if (!validator.current) validator.current = new SimpleReactValidator({
    element: message => <div className="text-danger small mt-1">{message}</div>,
    messages: { required: 'Este campo es obligatorio.', email: 'Ingresa un correo válido.', min: 'El campo es demasiado corto (mínimo :min caracteres).', max: 'El campo supera el máximo de :max caracteres.' },
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
  }

  function handleFile(event) {
    const selected = event.target.files?.[0] || null;
    setFile(selected);
    setFileError(validateFile(selected));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setFeedback(null);
    const invalidFile = validateFile(file);
    setFileError(invalidFile);
    // El formulario puede validarse sin sesión, pero solo un usuario autenticado puede escribir.
    if (!validator.current.allValid() || invalidFile) {
      validator.current.showMessages();
      forceRender();
      return;
    }
    if (!user) {
      setFeedback({ type: 'warning', message: 'Inicia sesión en Mi cuenta antes de guardar la solicitud.' });
      return;
    }
    setBusy(true);
    try {
      const result = await saveRequest(user, fields, file);
      setFeedback({ type: 'success', message: `Solicitud guardada. ID: ${result.id}${result.attachment ? ' · Archivo subido a Storage.' : ' · Sin archivo adjunto.'}` });
      setFields({ name: '', email: user.email || '', message: '' });
      setFile(null);
      setFileError('');
      if (fileInput.current) fileInput.current.value = '';
      validator.current.hideMessages();
    } catch (error) {
      setFeedback({ type: 'danger', message: firebaseError(error) });
    } finally { setBusy(false); }
  }

  return (
    <section id="solicitud" className="section-block" aria-labelledby="request-title">
      <p className="eyebrow">Ejercicio 2 · Formulario y Firestore / Ejercicio 3 · Storage</p>
      <h2 id="request-title" className="h3">Solicitud de compra</h2>
      <p className="text-secondary">Envíanos una consulta sobre los productos. No se realiza ningún cobro ni pedido real.</p>
      <div className="card shadow-sm"><div className="card-body">
        {!user && <div className="alert alert-info">Puedes probar las validaciones ahora. Para guardar, debes <a href="#cuenta" className="alert-link">iniciar sesión</a>.</div>}
        {/* noValidate desactiva las validaciones nativas para demostrar la biblioteca. */}
        <form noValidate onSubmit={handleSubmit}>
          <fieldset disabled={busy}>
            <div className="mb-3">
              <label className="form-label" htmlFor="request-name">Nombre completo *</label>
              <input id="request-name" name="name" className="form-control" autoComplete="name" value={fields.name} onChange={handleChange} />
              {validator.current.message('name', fields.name.trim(), 'required|min:3|max:100')}
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="request-email">Correo electrónico *</label>
              <input id="request-email" name="email" type="email" className="form-control" autoComplete="email" value={fields.email} onChange={handleChange} />
              {validator.current.message('email', fields.email.trim(), 'required|email|max:254')}
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="request-message">Descripción de la solicitud *</label>
              <textarea id="request-message" name="message" className="form-control" rows={4} value={fields.message} onChange={handleChange} placeholder="Ej.: Quisiera consultar por el notebook y un teclado." />
              {validator.current.message('message', fields.message.trim(), 'required|min:10|max:1000')}
            </div>

              <div className="mb-3">

                <label className="form-label" htmlFor="request-file">
                  Archivo adjunto (opcional)
                </label>

                <input
                  id="request-file"
                  type="file"
                  ref={fileInput}
                  className="form-control"
                  accept="image/jpeg,image/png,application/pdf"
                  onChange={handleFile}
                  aria-describedby="file-help"
                  disabled={!storage}
                />

                <div id="file-help" className="form-text">
                  {storage
                    ? 'JPG, PNG o PDF. Máximo 5 MB. No adjuntes datos sensibles.'
                    : 'La subida de archivos está disponible únicamente en el modo emulador de Firebase.'}
                </div>

                {fileError && (
                  <div className="text-danger small mt-1" role="alert">
                    {fileError}
                  </div>
                )}

              </div>

            <button type="submit" className="btn btn-primary">{busy ? 'Guardando…' : 'Enviar solicitud'}</button>
          </fieldset>
        </form>
        {feedback && <div className={`alert alert-${feedback.type} mt-3 mb-0 text-break`} role="status">{feedback.message}</div>}
      </div></div>
    </section>
  );
}
