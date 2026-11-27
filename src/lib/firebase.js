
import { initializeApp } from 'firebase/app';

import {
  getAuth,
  connectAuthEmulator
} from 'firebase/auth';

import {
  getFirestore,
  connectFirestoreEmulator
} from 'firebase/firestore';

import {
  getStorage,
  connectStorageEmulator
} from 'firebase/storage';

// Detectar si estamos ejecutando el modo emulador.
// Solo se habilita durante el desarrollo.
export const useEmulators =
  import.meta.env.DEV &&
  import.meta.env.MODE === 'emulator';

// Configuración de Firebase en la nube.
const cloudConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Configuración ficticia para los emuladores.
// No utiliza los datos del proyecto real.
const emulatorConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'demo-techstore.firebaseapp.com',
  projectId: 'demo-techstore',
  storageBucket: 'demo-techstore.appspot.com',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:demo-techstore',
};

// Seleccionar la configuración correspondiente.
const config = useEmulators
  ? emulatorConfig
  : cloudConfig;

// Comprobar que Firebase está configurado.
export const firebaseReady = Object.entries(config)
  .filter(([key]) => key !== 'storageBucket')
  .every(([, value]) => Boolean(value?.trim()));

// Inicializar Firebase.
const app = firebaseReady
  ? initializeApp(config)
  : null;

// Inicializar los servicios.
export const auth = app ? getAuth(app) : null;

export const db = app ? getFirestore(app) : null;

// Storage estará disponible únicamente en modo emulador,
// ya que el proyecto en la nube utiliza el plan Spark.
export const storage =
  app && useEmulators && config.storageBucket?.trim()
    ? getStorage(app)
    : null;

// Conectar los servicios con los emuladores locales.
if (useEmulators && app) {
  connectAuthEmulator(
    auth,
    'http://127.0.0.1:9099'
  );

  connectFirestoreEmulator(
    db,
    '127.0.0.1',
    8080
  );

  connectStorageEmulator(
    storage,
    '127.0.0.1',
    9199
  );

  console.info('Firebase: modo emulador local activo');
}

// Gestionar los mensajes de error de Firebase.
export function firebaseError(error) {
  const messages = {
    'auth/invalid-credential':
      'Correo o contraseña incorrectos.',

    'auth/wrong-password':
      'Correo o contraseña incorrectos.',

    'auth/user-not-found':
      'Correo o contraseña incorrectos.',

    'auth/email-already-in-use':
      'Ese correo ya está registrado.',

    'auth/weak-password':
      'La contraseña no cumple los requisitos.',

    'auth/invalid-email':
      'El correo no es válido.',

    'auth/operation-not-allowed':
      'Habilita correo y contraseña en Firebase Authentication.',

    'auth/network-request-failed':
      'No se pudo conectar. Revisa tu conexión.',

    'auth/too-many-requests':
      'Demasiados intentos. Intenta más tarde.',

    'permission-denied':
      'Firestore rechazó el acceso. Revisa la sesión y las reglas.',

    'storage/unauthorized':
      'Storage rechazó el acceso. Revisa las reglas y la sesión.',

    'storage/quota-exceeded':
      'Se superó la cuota de almacenamiento.',

    'storage/not-configured':
      'Configura un bucket de Storage para subir archivos.',

    'storage/bucket-not-found':
      'No se encontró el bucket. Revisa la configuración de Storage.',

    'unavailable':
      'El servicio no está disponible. Revisa tu conexión.',
  };

  return messages[error?.code] ??
    `No se pudo completar la operación (${error?.code || 'error desconocido'}).`;
}
