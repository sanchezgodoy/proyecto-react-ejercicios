# 🎨 Ejercicio 3: Bootstrap, Authentication y Storage

## Descripción

Aplicación completa con estilos Bootstrap, sistema de autenticación de usuarios y subida de archivos a Firebase Storage.

## Objetivos Cumplidos

1. ✅ Estilizar el formulario y componentes con Bootstrap
2. ✅ Implementar Firebase Authentication
3. ✅ Implementar Firebase Storage
4. ✅ Configurar Android Studio, Gradle y Cordova
5. ✅ Exportar el proyecto a APK
6. ✅ Firmar el APK y probarlo en un dispositivo

## Tecnologías

- **React-Bootstrap**: Componentes UI de Bootstrap para React
- **Firebase Authentication**: Sistema de autenticación
- **Firebase Storage**: Almacenamiento de archivos
- **Firebase Firestore**: Base de datos
- **Apache Cordova**: Para exportar a APK

## Componentes

### StyledApp.js

**Funcionalidades principales:**
1. Sistema de registro/login
2. Gestión de sesiones
3. Formulario de publicaciones
4. Subida de imágenes
5. Preview de imágenes
6. Guardado en Firestore

## Firebase Authentication

### Configuración

```javascript
import { getAuth } from 'firebase/auth';
export const auth = getAuth(app);
```

### Habilitar en Firebase Console:

1. Ve a "Authentication"
2. Clic en "Comenzar"
3. Habilita "Correo electrónico/Contraseña"

### Métodos Implementados

#### Registro
```javascript
import { createUserWithEmailAndPassword } from 'firebase/auth';

await createUserWithEmailAndPassword(auth, email, password);
```

#### Login
```javascript
import { signInWithEmailAndPassword } from 'firebase/auth';

await signInWithEmailAndPassword(auth, email, password);
```

#### Logout
```javascript
import { signOut } from 'firebase/auth';

await signOut(auth);
```

#### Escuchar cambios de autenticación
```javascript
import { onAuthStateChanged } from 'firebase/auth';

onAuthStateChanged(auth, (user) => {
  if (user) {
    // Usuario autenticado
  } else {
    // Usuario no autenticado
  }
});
```

### Manejo de Errores

```javascript
getAuthErrorMessage = (errorCode) => {
  const messages = {
    'auth/email-already-in-use': 'Este email ya está registrado',
    'auth/invalid-email': 'Email inválido',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
    'auth/user-not-found': 'Usuario no encontrado',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/invalid-credential': 'Credenciales inválidas'
  };
  return messages[errorCode] || 'Error de autenticación';
}
```

## Firebase Storage

### Configuración

```javascript
import { getStorage } from 'firebase/storage';
export const storage = getStorage(app);
```

### Habilitar en Firebase Console:

1. Ve a "Storage"
2. Clic en "Comenzar"
3. Selecciona "Modo de prueba"

### Reglas de Storage (modo prueba)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

### Subir Imagen

```javascript
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// 1. Crear referencia
const storageRef = ref(storage, `imagenes/${Date.now()}_${imagen.name}`);

// 2. Subir archivo
await uploadBytes(storageRef, imagen);

// 3. Obtener URL de descarga
const imageUrl = await getDownloadURL(storageRef);
```

### Guardar en Firestore con URL

```javascript
await addDoc(collection(db, 'publicaciones'), {
  nombre,
  descripcion,
  imageUrl,           // URL de Firebase Storage
  userId: user.uid,
  userEmail: user.email,
  fechaCreacion: serverTimestamp()
});
```

## Bootstrap y React-Bootstrap

### Instalación
```bash
npm install bootstrap react-bootstrap
```

### Importación
```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
```

### Componentes Utilizados

| Componente | Uso |
|------------|-----|
| Container | Contenedor principal responsive |
| Row / Col | Sistema de grid |
| Card | Tarjetas para Auth y Storage |
| Form | Formularios estilizados |
| Button | Botones con variantes |
| Alert | Mensajes de éxito/error |
| Image | Imágenes con thumbnail |
| Spinner | Indicador de carga |

### Ejemplo de Uso

```javascript
<Card className="shadow">
  <Card.Header className="bg-primary text-white">
    <h4>Título</h4>
  </Card.Header>
  <Card.Body>
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" required />
      </Form.Group>
      <Button variant="primary" type="submit">
        Enviar
      </Button>
    </Form>
  </Card.Body>
</Card>
```

## Flujo Completo de la Aplicación

### 1. Usuario no autenticado
- Ve formulario de login/registro
- Puede elegir entre iniciar sesión o registrarse
- Ingresa email y contraseña
- Sistema valida credenciales

### 2. Registro exitoso
- Se crea cuenta en Firebase Auth
- Usuario queda automáticamente autenticado
- Se muestra mensaje de bienvenida

### 3. Usuario autenticado
- Ve formulario de publicaciones
- Puede completar nombre y descripción
- Selecciona imagen del dispositivo
- Ve preview de la imagen
- Al enviar:
  1. Imagen se sube a Storage
  2. Se obtiene URL de la imagen
  3. Datos se guardan en Firestore
  4. Formulario se resetea
  5. Se muestra mensaje de éxito

### 4. Cerrar sesión
- Usuario puede hacer logout
- Vuelve a ver formulario de login

## Exportar a APK con Cordova

### Requisitos Previos

1. **Java JDK**
```bash
# Verificar instalación
java -version
javac -version
```

2. **Android Studio**
   - Descargar de https://developer.android.com/studio
   - Instalar Android SDK
   - Configurar variables de entorno:
     ```bash
     export ANDROID_HOME=$HOME/Android/Sdk
     export PATH=$PATH:$ANDROID_HOME/tools
     export PATH=$PATH:$ANDROID_HOME/platform-tools
     ```

3. **Gradle**
   - Viene incluido con Android Studio
   - O instalar manualmente

### Pasos para Exportar

#### 1. Compilar proyecto React
```bash
npm run build
```

#### 2. Instalar Cordova
```bash
npm install -g cordova
```

#### 3. Crear proyecto Cordova
```bash
cordova create myApp com.miapp.ejemplo MiApp
cd myApp
```

#### 4. Copiar archivos build
```bash
rm -rf www/*
cp -r ../build/* www/
```

#### 5. Agregar plataforma Android
```bash
cordova platform add android
```

#### 6. Configurar config.xml
```xml
<widget id="com.miapp.ejemplo" version="1.0.0">
    <name>MiApp</name>
    <description>Descripción de mi app</description>
    <author email="tu@email.com">Tu Nombre</author>
    
    <preference name="Orientation" value="portrait" />
    <preference name="Fullscreen" value="false" />
    
    <platform name="android">
        <icon src="res/icon.png" />
    </platform>
</widget>
```

#### 7. Compilar APK
```bash
# APK de debug
cordova build android

# APK de release (sin firmar)
cordova build android --release
```

El APK se genera en:
```
platforms/android/app/build/outputs/apk/debug/app-debug.apk
# o
platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk
```

### Firmar el APK

#### 1. Generar keystore
```bash
keytool -genkey -v -keystore my-release-key.keystore \
  -alias my-key-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Responde las preguntas:
- Nombre y apellido
- Unidad organizativa
- Organización
- Ciudad
- Estado/Provincia
- Código de país

#### 2. Firmar APK
```bash
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore my-release-key.keystore \
  platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk \
  my-key-alias
```

#### 3. Optimizar con zipalign
```bash
# zipalign viene con Android SDK
$ANDROID_HOME/build-tools/[version]/zipalign -v 4 \
  platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk \
  my-app-release.apk
```

#### 4. Verificar firma
```bash
jarsigner -verify -verbose -certs my-app-release.apk
```

### Instalar en Dispositivo

#### Por cable USB:
```bash
adb install my-app-release.apk
```

#### Por transferencia:
1. Copia el APK al dispositivo
2. Habilita "Fuentes desconocidas" en configuración
3. Abre el APK y instala

## Pruebas del APK

1. **Registro de usuario**
   - Crear nueva cuenta
   - Verificar en Firebase Console

2. **Login**
   - Iniciar sesión con cuenta creada
   - Verificar que se mantiene la sesión

3. **Subida de imagen**
   - Seleccionar imagen de galería
   - Verificar preview
   - Guardar publicación
   - Comprobar en Storage y Firestore

4. **Logout**
   - Cerrar sesión
   - Verificar que regresa a pantalla de login

5. **Persistencia**
   - Cerrar y abrir app
   - Verificar que mantiene sesión

## Solución de Problemas

### Cordova no encuentra Android SDK
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Error de firma
- Verifica que el keystore existe
- Usa la contraseña correcta
- Verifica el alias correcto

### APK no instala
- Verifica que está firmado
- Habilita "Fuentes desconocidas"
- Revisa permisos en AndroidManifest.xml

### Firebase no funciona en APK
- Verifica que Firebase está configurado
- Revisa reglas de seguridad
- Asegúrate de tener internet en el dispositivo

## Posibles Mejoras

- Login con Google/Facebook
- Recuperación de contraseña
- Perfil de usuario con foto
- Galería de publicaciones
- Likes y comentarios
- Notificaciones push
- Modo offline con sincronización
- Compresión de imágenes antes de subir
