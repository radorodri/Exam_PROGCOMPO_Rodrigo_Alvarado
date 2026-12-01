# TechStore - Examen Programacion de Componentes - Rodrigo Alvarado

Aplicación web y móvil de demostración desarrollada para la evaluación final de Programación de Componentes. Integra un catálogo de productos tecnológicos, un carrito de compras y un formulario de solicitudes mediante React y Firebase. El proyecto utiliza Apache Cordova para el empaquetado en Android.

Los productos y precios son ficticios. La aplicación no realiza ventas ni procesa pagos reales.

## Funcionalidades

### Ejercicio 1 — Componentes y gestión de estado

- Catálogo dinámico de productos mediante `map()`.
- Comunicación entre componentes padre e hijo mediante props y callbacks.
- Gestión del carrito mediante `state` y `this.setState()`.
- Actualización de cantidades, eliminación de productos y cálculo del total.

### Ejercicio 2 — Formulario y Firestore

- Formulario de solicitudes con campos controlados por React.
- Validación de campos obligatorios, formato de correo y longitud de textos mediante Simple React Validator.
- Almacenamiento de solicitudes en Cloud Firestore, asociadas al usuario autenticado.

### Ejercicio 3 — Diseño, Firebase y Android

- Interfaz adaptable mediante Bootstrap y CSS.
- Registro, inicio y cierre de sesión mediante Firebase Authentication.
- Subida de imágenes JPG, PNG y documentos PDF de hasta 5 MB mediante Firebase Storage Emulator.
- Reglas de acceso a documentos y archivos basadas en el UID del usuario.
- Configuración de Cordova para compilar y distribuir la aplicación como APK de Android.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React 18 y JavaScript | Componentes, estado y lógica de la aplicación. |
| Vite 6 | Entorno de desarrollo y compilación. |
| Bootstrap 5 y CSS | Diseño de la interfaz. |
| Simple React Validator | Validación de formularios. |
| Firebase SDK 11.10.0 | Authentication, Firestore y Storage. |
| Firebase Emulator Suite | Pruebas locales de servicios Firebase. |
| Apache Cordova 12 / cordova-android 13 | Empaquetado de la aplicación web para Android. |
| Android SDK y Gradle | Construcción del APK. |
| Git y GitHub | Control de versiones y distribución del código fuente. |
| Netlify | Plataforma de despliegue web. |

## Estructura del proyecto

```text
techstore/
├── src/
│   ├── assets/                 # Ilustraciones de los productos
│   ├── components/
│   │   ├── ProductList.jsx     # Componente padre y estado del carrito
│   │   ├── ProductCard.jsx     # Componente hijo y callbacks
│   │   ├── Cart.jsx            # Visualización y gestión del carrito
│   │   ├── AuthForm.jsx        # Autenticación de usuarios
│   │   └── RequestForm.jsx     # Formulario y validaciones
│   ├── data/products.js        # Catálogo de productos
│   ├── lib/                    # Lógica del carrito y servicios Firebase
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── styles.css              # Estilos personalizados
├── mobile/                     # Proyecto Cordova
├── scripts/                    # Sincronización de la compilación web
├── tests/                      # Pruebas unitarias del carrito
├── firebase.json               # Configuración de Firebase y emuladores
├── firestore.rules             # Reglas de Firestore
├── storage.rules               # Reglas de Storage
├── .env.example                # Plantilla de variables de entorno
├── netlify.toml                # Configuración de despliegue
├── package.json                # Dependencias y scripts
└── README.md
```

## Instalación y ejecución

Requisitos para la versión web: Node.js 22 (22.12 o superior dentro de la rama 22) o Node.js 24.11.1, y npm. Desde la raíz del repositorio:

```bash
npm ci
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/` o en la dirección indicada por Vite. Sin configuración de Firebase, se puede utilizar el catálogo, el carrito y las validaciones.

Para habilitar Authentication y Firestore en la nube, copiar `.env.example` a `.env.local` y completar las seis variables `VITE_FIREBASE_*` con la configuración de una aplicación web de Firebase. Habilitar el proveedor de correo electrónico y contraseña, crear la base de datos predeterminada de Firestore y publicar las reglas de `firestore.rules`. Reiniciar Vite después de modificar las variables.

### Modo emulador

Requiere Firebase CLI y JDK 21. Ejecutar en terminales independientes desde la raíz:

```bash
firebase emulators:start --only auth,firestore,storage --project demo-techstore
```

```bash
npm run dev -- --mode emulator
```

La interfaz de administración está disponible en `http://127.0.0.1:4000/`. Este entorno utiliza datos locales independientes de Firebase Cloud y permite probar los tres servicios, incluida la subida de archivos.

### Pruebas y compilación web

```bash
npm test
npm run build
npm run preview
```

El proyecto incluye cinco pruebas unitarias para la lógica del carrito. La compilación de producción se genera en `dist/`, directorio utilizado para el despliegue en Netlify.

### Compilación Android

Entorno de referencia: JDK 17, Android SDK Platform 34, Build Tools 34.0.0, Gradle 8.7 y Android Studio para administrar el SDK. Configurar `JAVA_HOME`, `ANDROID_HOME` y las herramientas en `PATH`.

```bash
npm run mobile:sync
cd mobile
npm install
npx cordova platform add android@13.0.0
npx cordova build android --release -- --packageType=apk
```

Agregar la plataforma únicamente si todavía no está instalada. El APK release debe alinearse con `zipalign`, firmarse con `apksigner` y verificarse antes de instalarlo. Las claves de firma se mantienen fuera del repositorio.

## Almacenamiento y seguridad

Las solicitudes se almacenan en `usuarios/{uid}/solicitudes/{id}` en Firestore, con el nombre, correo, descripción, fecha de creación y, cuando corresponde, metadatos del archivo adjunto. Las reglas de Firebase restringen el acceso a los recursos del usuario autenticado. Las contraseñas son gestionadas por Firebase Authentication y no se almacenan en Firestore.

## Alcance y limitaciones

- El catálogo es ficticio y el carrito conserva su estado durante la sesión de la página.
- Firebase Authentication y Firestore funcionan en la nube con conexión a Internet.
- La subida de archivos se implementó y probó con Firebase Storage Emulator, debido a que Cloud Storage requiere habilitar la facturación en el proyecto utilizado. Los adjuntos están deshabilitados en el modo nube, incluida la compilación web y Android de producción.
- La configuración de firma, compilaciones generadas y datos de prueba de los emuladores no se incluyen en el repositorio.

## Enlaces y entrega

- [**Repositorio**](https://github.com/radorodri/Exam_PROGCOMPO_Rodrigo_Alvarado).
- [**Aplicación web**](https://unrivaled-mochi-b9589d.netlify.app/) (Netlify).
- **APK Android:** Adjunto al .Zip .

## Información académica

**Asignatura:** Programación de Componentes  
**Proyecto:** TechStore — Evaluación final  
**Carrera:** Analista Programador
