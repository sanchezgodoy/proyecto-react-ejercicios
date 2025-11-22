# 📚 Proyecto React - 3 Ejercicios Completos

Proyecto desarrollado con React que incluye tres ejercicios completos: Carrito de compras, Formulario con validación y Firebase, y aplicación con Bootstrap, Authentication y Storage.

## 🎯 Descripción del Proyecto

Este proyecto contiene tres ejercicios independientes que demuestran diferentes conceptos y tecnologías de desarrollo web moderno con React:

1. **Ejercicio 1**: Carrito de compras con comunicación padre-hijo
2. **Ejercicio 2**: Formulario con validación y Firebase Firestore
3. **Ejercicio 3**: Aplicación estilizada con Bootstrap, Firebase Auth y Storage

## 🚀 Tecnologías Utilizadas

- **React** 18.x
- **Firebase** (Firestore, Authentication, Storage)
- **Bootstrap** 5.x y React-Bootstrap
- **Simple React Validator** - Validación de formularios
- **JavaScript ES6+**
- **CSS3**

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (v14 o superior)
- **npm** (v6 o superior)
- Cuenta de **Firebase** (gratuita)

## 🔧 Instalación

### 1. Clonar o descargar el proyecto

```bash
# Si tienes el proyecto en ZIP, descomprime y navega a la carpeta
cd proyecto-react-ejercicios
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

**IMPORTANTE**: Debes configurar tus propias credenciales de Firebase para que los ejercicios 2 y 3 funcionen correctamente.

#### Paso a paso:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto (o usa uno existente)
3. En la configuración del proyecto, registra una aplicación web
4. Copia las credenciales de configuración
5. Abre el archivo `src/config/firebase.js`
6. Reemplaza las credenciales con las tuyas:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
```

#### Habilitar servicios de Firebase:

1. **Firestore Database**:
   - En Firebase Console, ve a "Firestore Database"
   - Haz clic en "Crear base de datos"
   - Selecciona "Modo de prueba" para desarrollo

2. **Authentication**:
   - Ve a "Authentication"
   - Haz clic en "Comenzar"
   - Habilita "Correo electrónico/Contraseña"

3. **Storage**:
   - Ve a "Storage"
   - Haz clic en "Comenzar"
   - Selecciona "Modo de prueba"

## ▶️ Ejecutar el Proyecto

```bash
npm start
```

La aplicación se abrirá automáticamente en [http://localhost:3000](http://localhost:3000)

## 📖 Descripción de los Ejercicios

### 🛒 Ejercicio 1: Carrito de Compras

**Conceptos implementados:**
- ✅ Componente Padre (`ProductList`) que gestiona el estado
- ✅ Componente Hijo (`ProductItem`) que renderiza productos
- ✅ Uso de `map()` para listar productos dinámicamente
- ✅ **Props**: Paso de datos de padre a hijo
- ✅ **Callbacks**: Comunicación de hijo a padre
- ✅ **State management** con `this.setState()`
- ✅ Actualización del carrito en tiempo real

**Funcionalidades:**
- Ver lista de productos disponibles
- Agregar productos al carrito
- Ver carrito con cantidades y total
- Remover productos del carrito
- Cálculo automático del total

### 📝 Ejercicio 2: Formulario con Validación

**Conceptos implementados:**
- ✅ Formulario controlado con React
- ✅ Validación con `simple-react-validator`
- ✅ Conexión a **Firebase Firestore**
- ✅ Guardado de datos en base de datos
- ✅ Manejo de estados (loading, success, error)
- ✅ Timestamps del servidor

**Funcionalidades:**
- Formulario de contacto completo
- Validación en tiempo real
- Mensajes de error personalizados
- Guardar datos en Firestore
- Feedback visual del estado de envío

### 🎨 Ejercicio 3: Bootstrap, Auth & Storage

**Conceptos implementados:**
- ✅ Estilizado con **Bootstrap** y **React-Bootstrap**
- ✅ **Firebase Authentication** (registro/login)
- ✅ **Firebase Storage** (subida de imágenes)
- ✅ **Firestore Database** (persistencia de datos)
- ✅ Componentes Bootstrap (Card, Form, Button, Alert, etc.)
- ✅ Preview de imágenes antes de subir
- ✅ Manejo de sesiones de usuario

**Funcionalidades:**
- Sistema de registro e inicio de sesión
- Autenticación con email/password
- Subida de imágenes a Firebase Storage
- Guardado de publicaciones con imagen y datos
- Interfaz moderna con Bootstrap
- Estados de carga y feedback visual

## �� Estructura del Proyecto

```
proyecto-react-ejercicios/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── ejercicio1/
│   │   ├── ProductList.js       # Componente padre
│   │   ├── ProductList.css
│   │   ├── ProductItem.js       # Componente hijo
│   │   └── ProductItem.css
│   ├── ejercicio2/
│   │   ├── ContactForm.js       # Formulario con validación
│   │   └── ContactForm.css
│   ├── ejercicio3/
│   │   ├── StyledApp.js         # App con Bootstrap y Firebase
│   │   └── StyledApp.css
│   ├── config/
│   │   └── firebase.js          # Configuración de Firebase
│   ├── App.js                   # Componente principal
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🔨 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Compilar para producción
npm run build

# Ejecutar tests
npm test

# Exponer configuración de webpack
npm run eject
```

## 📱 Exportar a APK (Ejercicio 3)

Para exportar la aplicación a APK usando Cordova:

### Requisitos:
- Java JDK 8 o superior
- Android Studio
- Gradle
- Apache Cordova

### Pasos:

1. **Compilar el proyecto React:**
```bash
npm run build
```

2. **Instalar Cordova globalmente:**
```bash
npm install -g cordova
```

3. **Crear proyecto Cordova:**
```bash
cordova create myApp com.example.app MyApp
cd myApp
```

4. **Copiar archivos build:**
```bash
# Copiar el contenido de la carpeta build/ a www/
cp -r ../build/* www/
```

5. **Agregar plataforma Android:**
```bash
cordova platform add android
```

6. **Compilar APK:**
```bash
cordova build android --release
```

7. **Firmar el APK:**
```bash
# Generar keystore
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

# Firmar APK
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore my-release-key.keystore platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk my-key-alias

# Optimizar APK
zipalign -v 4 platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk my-app-release.apk
```

El APK firmado estará en `my-app-release.apk`

## 🐛 Solución de Problemas

### Firebase no conecta:
- Verifica que hayas configurado correctamente las credenciales en `src/config/firebase.js`
- Asegúrate de haber habilitado Firestore, Authentication y Storage en Firebase Console
- Revisa las reglas de seguridad en Firebase Console

### Errores de validación:
- Verifica que todos los campos requeridos estén completos
- Revisa la consola del navegador para más detalles

### Errores al compilar:
```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 🌐 Navegadores Compatibles

- Chrome (recomendado)
- Firefox
- Safari
- Edge

## 📝 Notas Importantes

1. **Seguridad**: Las credenciales de Firebase en este proyecto están en modo de desarrollo. Para producción, configura reglas de seguridad adecuadas.

2. **Ejercicio 1**: Funciona completamente sin Firebase, es independiente.

3. **Ejercicios 2 y 3**: Requieren configuración de Firebase para funcionar correctamente.

4. **Modo de desarrollo**: El proyecto incluye advertencias de seguridad de npm que pueden ser ignoradas en desarrollo.

## 📚 Recursos de Aprendizaje

- [Documentación de React](https://react.dev/)
- [Documentación de Firebase](https://firebase.google.com/docs)
- [Bootstrap](https://getbootstrap.com/)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Simple React Validator](https://www.npmjs.com/package/simple-react-validator)
- [Cordova](https://cordova.apache.org/)

## 👨‍💻 Autor

Proyecto desarrollado como ejercicio de aprendizaje de React, Firebase y Bootstrap.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

**¡Gracias por usar este proyecto! Si tienes preguntas o sugerencias, no dudes en contactar.**
