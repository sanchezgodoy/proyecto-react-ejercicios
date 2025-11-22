# 📝 Ejercicio 2: Formulario con Validación y Firebase

## Descripción

Formulario de contacto con validación en tiempo real y conexión a Firebase Firestore para almacenamiento de datos.

## Objetivos Cumplidos

1. ✅ Crear un formulario con React
2. ✅ Configurar `simple-react-validator` para validaciones
3. ✅ Conectar la aplicación a Firebase
4. ✅ Guardar los datos del formulario en Firestore Database

## Componentes

### ContactForm.js

**Responsabilidades:**
- Renderizar formulario de contacto
- Validar campos en tiempo real
- Gestionar estado del formulario
- Conectar con Firebase Firestore
- Mostrar feedback al usuario

## Configuración de Firebase

### Archivo: `src/config/firebase.js`

```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

### Pasos para configurar Firebase:

1. **Crear proyecto en Firebase Console**
   - Ve a https://console.firebase.google.com/
   - Clic en "Agregar proyecto"
   - Sigue el asistente de configuración

2. **Registrar aplicación web**
   - En tu proyecto, clic en el ícono web (</>)
   - Registra tu app
   - Copia las credenciales

3. **Habilitar Firestore**
   - Ve a "Firestore Database"
   - Clic en "Crear base de datos"
   - Selecciona "Modo de prueba" (para desarrollo)

4. **Reglas de seguridad (modo prueba)**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

## Validación con simple-react-validator

### Instalación
```bash
npm install simple-react-validator
```

### Configuración
```javascript
import SimpleReactValidator from 'simple-react-validator';

// En el constructor
this.validator = new SimpleReactValidator({
  messages: {
    required: 'Este campo es obligatorio',
    email: 'Ingresa un email válido',
    phone: 'Ingresa un teléfono válido',
    min: 'Mínimo :min caracteres',
    max: 'Máximo :max caracteres'
  },
  locale: 'es'
});
```

### Uso en el formulario
```javascript
{this.validator.message('nombre', formData.nombre, 'required|min:3|max:50')}
```

## Campos del Formulario

| Campo | Tipo | Validaciones |
|-------|------|--------------|
| Nombre | text | required, min:3, max:50 |
| Email | email | required, email |
| Teléfono | tel | required, phone |
| País | select | required |
| Mensaje | textarea | required, min:10, max:500 |

## Estado del Formulario

```javascript
{
  formData: {
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
    pais: ''
  },
  isSubmitting: false,
  submitSuccess: false,
  submitError: null
}
```

## Flujo de Envío

1. Usuario completa el formulario
2. Al hacer submit, se validan todos los campos
3. Si es válido:
   - Se muestra estado "Enviando..."
   - Se guardan datos en Firestore
   - Se muestra mensaje de éxito
   - Se resetea el formulario
4. Si hay error:
   - Se muestra mensaje de error
   - Se mantienen los datos del formulario

## Guardado en Firestore

```javascript
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

await addDoc(collection(db, 'contactos'), {
  ...this.state.formData,
  fechaCreacion: serverTimestamp()
});
```

### Estructura en Firestore:
```
contactos/
  └── [documento-id]
      ├── nombre: "Juan Pérez"
      ├── email: "juan@email.com"
      ├── telefono: "+34 600 000 000"
      ├── pais: "España"
      ├── mensaje: "Mensaje de prueba"
      └── fechaCreacion: [timestamp]
```

## Manejo de Estados

### Loading State
```javascript
{isSubmitting && <Spinner />}
```

### Success State
```javascript
{submitSuccess && (
  <Alert variant="success">
    ✅ ¡Formulario enviado exitosamente!
  </Alert>
)}
```

### Error State
```javascript
{submitError && (
  <Alert variant="danger">
    ❌ {submitError}
  </Alert>
)}
```

## Estilos

**ContactForm.css** incluye:
- Diseño responsive de dos columnas
- Estilos para inputs y labels
- Estilos para mensajes de validación
- Alertas de éxito/error
- Información sobre Firebase

## Pruebas Sugeridas

1. **Validaciones**:
   - Intentar enviar formulario vacío
   - Probar email inválido
   - Nombre muy corto
   - Mensaje muy largo

2. **Envío exitoso**:
   - Completar todos los campos correctamente
   - Verificar mensaje de éxito
   - Comprobar en Firebase Console que se guardó

3. **Manejo de errores**:
   - Desconectar internet y enviar
   - Configuración incorrecta de Firebase

## Verificar Datos en Firebase

1. Ve a Firebase Console
2. Navega a "Firestore Database"
3. Busca la colección "contactos"
4. Verifica los documentos guardados

## Posibles Mejoras

- Captcha para prevenir spam
- Confirmación por email
- Límite de envíos por IP/usuario
- Validaciones personalizadas más complejas
- Internacionalización (i18n)
- Notificaciones en tiempo real
