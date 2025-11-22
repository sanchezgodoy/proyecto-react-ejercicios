import React, { Component } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Image, Spinner } from 'react-bootstrap';
import { auth, storage, db } from '../config/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import 'bootstrap/dist/css/bootstrap.min.css';
import './StyledApp.css';

class StyledApp extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      // Auth state
      user: null,
      email: '',
      password: '',
      authError: null,
      authSuccess: null,
      
      // Form state
      nombre: '',
      descripcion: '',
      imagen: null,
      imagenPreview: null,
      
      // Upload state
      uploading: false,
      uploadSuccess: null,
      uploadError: null,
      
      // View state
      isLogin: true
    };
  }

  componentDidMount() {
    // Escuchar cambios en el estado de autenticación
    this.unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        this.setState({ 
          user,
          authSuccess: `Bienvenido, ${user.email}!`,
          authError: null
        });
        setTimeout(() => this.setState({ authSuccess: null }), 3000);
      } else {
        this.setState({ user: null });
      }
    });
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  // Manejar registro
  handleRegister = async (e) => {
    e.preventDefault();
    const { email, password } = this.state;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      this.setState({ 
        email: '', 
        password: '',
        authError: null 
      });
    } catch (error) {
      this.setState({ authError: this.getAuthErrorMessage(error.code) });
    }
  };

  // Manejar login
  handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = this.state;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      this.setState({ 
        email: '', 
        password: '',
        authError: null 
      });
    } catch (error) {
      this.setState({ authError: this.getAuthErrorMessage(error.code) });
    }
  };

  // Manejar logout
  handleLogout = async () => {
    try {
      await signOut(auth);
      this.setState({ 
        authSuccess: 'Sesión cerrada exitosamente',
        authError: null 
      });
      setTimeout(() => this.setState({ authSuccess: null }), 3000);
    } catch (error) {
      this.setState({ authError: 'Error al cerrar sesión' });
    }
  };

  // Manejar selección de imagen
  handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      this.setState({ 
        imagen: file,
        imagenPreview: URL.createObjectURL(file)
      });
    }
  };

  // Subir imagen y guardar datos
  handleSubmitWithStorage = async (e) => {
    e.preventDefault();
    const { nombre, descripcion, imagen, user } = this.state;

    if (!user) {
      this.setState({ uploadError: 'Debes iniciar sesión primero' });
      return;
    }

    if (!imagen) {
      this.setState({ uploadError: 'Debes seleccionar una imagen' });
      return;
    }

    this.setState({ uploading: true, uploadError: null, uploadSuccess: null });

    try {
      // 1. Subir imagen a Storage
      const storageRef = ref(storage, `imagenes/${Date.now()}_${imagen.name}`);
      await uploadBytes(storageRef, imagen);
      const imageUrl = await getDownloadURL(storageRef);

      // 2. Guardar datos en Firestore
      await addDoc(collection(db, 'publicaciones'), {
        nombre,
        descripcion,
        imageUrl,
        userId: user.uid,
        userEmail: user.email,
        fechaCreacion: serverTimestamp()
      });

      // Resetear formulario
      this.setState({
        nombre: '',
        descripcion: '',
        imagen: null,
        imagenPreview: null,
        uploading: false,
        uploadSuccess: '✅ ¡Publicación guardada exitosamente!',
        uploadError: null
      });

      // Resetear el input de archivo
      document.getElementById('imagenInput').value = '';

      setTimeout(() => this.setState({ uploadSuccess: null }), 5000);

    } catch (error) {
      console.error('Error:', error);
      this.setState({
        uploading: false,
        uploadError: `Error al guardar: ${error.message}`
      });
    }
  };

  // Mensajes de error de autenticación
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
  };

  render() {
    const { 
      user, email, password, authError, authSuccess, isLogin,
      nombre, descripcion, imagenPreview, uploading, uploadSuccess, uploadError 
    } = this.state;

    return (
      <Container className="my-5">
        <h1 className="text-center mb-4">🎨 Ejercicio 3: Bootstrap, Auth & Storage</h1>

        <Row className="justify-content-center">
          {/* Columna de Autenticación */}
          <Col md={6} lg={5} className="mb-4">
            <Card className="shadow">
              <Card.Header className="bg-primary text-white">
                <h4 className="mb-0">🔐 Firebase Authentication</h4>
              </Card.Header>
              <Card.Body>
                {!user ? (
                  <>
                    <div className="d-flex justify-content-center mb-3">
                      <Button
                        variant={isLogin ? 'primary' : 'outline-primary'}
                        onClick={() => this.setState({ isLogin: true, authError: null })}
                        className="me-2"
                      >
                        Iniciar Sesión
                      </Button>
                      <Button
                        variant={!isLogin ? 'primary' : 'outline-primary'}
                        onClick={() => this.setState({ isLogin: false, authError: null })}
                      >
                        Registrarse
                      </Button>
                    </div>

                    <Form onSubmit={isLogin ? this.handleLogin : this.handleRegister}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="ejemplo@correo.com"
                          value={email}
                          onChange={(e) => this.setState({ email: e.target.value })}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="Mínimo 6 caracteres"
                          value={password}
                          onChange={(e) => this.setState({ password: e.target.value })}
                          required
                        />
                      </Form.Group>

                      {authError && <Alert variant="danger">{authError}</Alert>}
                      {authSuccess && <Alert variant="success">{authSuccess}</Alert>}

                      <Button variant="primary" type="submit" className="w-100">
                        {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                      </Button>
                    </Form>
                  </>
                ) : (
                  <div className="text-center">
                    <Alert variant="success">
                      <strong>Sesión activa:</strong><br />
                      {user.email}
                    </Alert>
                    <Button variant="danger" onClick={this.handleLogout}>
                      Cerrar Sesión
                    </Button>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Columna de Storage */}
          <Col md={6} lg={5} className="mb-4">
            <Card className="shadow">
              <Card.Header className="bg-success text-white">
                <h4 className="mb-0">📤 Firebase Storage</h4>
              </Card.Header>
              <Card.Body>
                {user ? (
                  <Form onSubmit={this.handleSubmitWithStorage}>
                    <Form.Group className="mb-3">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Título de la publicación"
                        value={nombre}
                        onChange={(e) => this.setState({ nombre: e.target.value })}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Descripción</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Describe tu publicación"
                        value={descripcion}
                        onChange={(e) => this.setState({ descripcion: e.target.value })}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Imagen</Form.Label>
                      <Form.Control
                        id="imagenInput"
                        type="file"
                        accept="image/*"
                        onChange={this.handleImageChange}
                        required
                      />
                    </Form.Group>

                    {imagenPreview && (
                      <div className="text-center mb-3">
                        <Image 
                          src={imagenPreview} 
                          alt="Preview" 
                          thumbnail 
                          style={{ maxHeight: '200px' }}
                        />
                      </div>
                    )}

                    {uploadSuccess && <Alert variant="success">{uploadSuccess}</Alert>}
                    {uploadError && <Alert variant="danger">{uploadError}</Alert>}

                    <Button 
                      variant="success" 
                      type="submit" 
                      className="w-100"
                      disabled={uploading}
                    >
                      {uploading ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            className="me-2"
                          />
                          Subiendo...
                        </>
                      ) : (
                        'Guardar Publicación'
                      )}
                    </Button>
                  </Form>
                ) : (
                  <Alert variant="warning">
                    ⚠️ Debes iniciar sesión para usar esta función
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Información del ejercicio */}
        <Row className="mt-4">
          <Col>
            <Card className="shadow-sm">
              <Card.Body className="bg-light">
                <h3 className="text-primary">📋 Conceptos Implementados:</h3>
                <Row>
                  <Col md={6}>
                    <ul>
                      <li>✅ Estilizado con Bootstrap y React-Bootstrap</li>
                      <li>✅ Firebase Authentication (registro/login)</li>
                      <li>✅ Firebase Storage (subida de imágenes)</li>
                      <li>✅ Firestore Database (guardar datos)</li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <ul>
                      <li>✅ Componentes Bootstrap (Card, Form, Button, etc.)</li>
                      <li>✅ Manejo de estados de autenticación</li>
                      <li>✅ Preview de imágenes antes de subir</li>
                      <li>✅ Feedback visual (Alerts, Spinners)</li>
                    </ul>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }
}

export default StyledApp;
