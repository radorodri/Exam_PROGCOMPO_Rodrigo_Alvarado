import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase.js';

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

export function validateFile(file) {
  if (!file) return '';
  if (!file.name || file.name.length > 255) return 'El nombre del archivo supera el límite permitido.';
  if (!ALLOWED_TYPES.includes(file.type)) return 'Selecciona una imagen JPG/PNG o un PDF.';
  if (file.size === 0 || file.size > MAX_FILE_SIZE) return 'El archivo debe pesar entre 1 byte y 5 MB.';
  return '';
}

// El mismo ID vincula el documento de Firestore con su archivo en Storage.
export async function saveRequest(user, fields, file) {
  if (!user || !db) throw new Error('Firebase o usuario no disponible');
  if (file && !storage) throw Object.assign(new Error('Storage no configurado'), { code: 'storage/not-configured' });
  const fileError = validateFile(file);
  if (fileError) throw new Error(fileError);
  const requestRef = doc(collection(db, 'usuarios', user.uid, 'solicitudes'));
  let uploadedRef = null;
  let attachment = null;

  try {
    if (file) {
      const path = `usuarios/${user.uid}/solicitudes/${requestRef.id}/adjunto`;
      const result = await uploadBytes(ref(storage, path), file, { contentType: file.type });
      uploadedRef = result.ref;
      attachment = { name: file.name, path, contentType: file.type, size: file.size };
    }
    await setDoc(requestRef, {
      name: fields.name.trim(),
      email: fields.email.trim(),
      message: fields.message.trim(),
      attachment,
      createdAt: serverTimestamp(),
    });
    return { id: requestRef.id, attachment };
  } catch (error) {
    // Solo limpiar si el rechazo de escritura es definitivo, no ante fallos de red ambiguos.
    if (uploadedRef && ['permission-denied', 'invalid-argument', 'unauthenticated'].includes(error.code)) {
      try { await deleteObject(uploadedRef); }
      catch (cleanupError) { console.warn('No se pudo limpiar el adjunto:', cleanupError.code); }
    }
    throw error;
  }
}
