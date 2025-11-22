import React, { Component } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './ContactForm.css';

class ContactForm extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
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
    };

    // Inicializar el validador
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
  }

  // Manejar cambios en los inputs
  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [name]: value
      }
    }));
  };

  // Enviar formulario a Firebase
  handleSubmit = async (e) => {
    e.preventDefault();

    // Validar formulario
    if (this.validator.allValid()) {
      this.setState({ isSubmitting: true, submitError: null });

      try {
        // Guardar en Firestore
        const docRef = await addDoc(collection(db, 'contactos'), {
          ...this.state.formData,
          fechaCreacion: serverTimestamp()
        });

        console.log('Documento guardado con ID:', docRef.id);

        // Resetear formulario
        this.setState({
          formData: {
            nombre: '',
            email: '',
            telefono: '',
            mensaje: '',
            pais: ''
          },
          isSubmitting: false,
          submitSuccess: true,
          submitError: null
        });

        this.validator.hideMessages();

        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
          this.setState({ submitSuccess: false });
        }, 5000);

      } catch (error) {
        console.error('Error al guardar:', error);
        this.setState({
          isSubmitting: false,
          submitError: 'Error al enviar el formulario. Verifica tu conexión a Firebase.'
        });
      }
    } else {
      // Mostrar mensajes de validación
      this.validator.showMessages();
      this.forceUpdate();
    }
  };

  render() {
    const { formData, isSubmitting, submitSuccess, submitError } = this.state;

    return (
      <div className="contact-form-container">
        <h1>📝 Ejercicio 2: Formulario con Validación y Firebase</h1>

        <div className="form-wrapper">
          <form onSubmit={this.handleSubmit} className="contact-form">
            <h2>Formulario de Contacto</h2>

            {/* Nombre */}
            <div className="form-group">
              <label htmlFor="nombre">Nombre Completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={this.handleInputChange}
                className="form-control"
                placeholder="Ingresa tu nombre completo"
              />
              {this.validator.message('nombre', formData.nombre, 'required|min:3|max:50')}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={this.handleInputChange}
                className="form-control"
                placeholder="ejemplo@correo.com"
              />
              {this.validator.message('email', formData.email, 'required|email')}
            </div>

            {/* Teléfono */}
            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={this.handleInputChange}
                className="form-control"
                placeholder="+34 600 000 000"
              />
              {this.validator.message('telefono', formData.telefono, 'required|phone')}
            </div>

            {/* País */}
            <div className="form-group">
              <label htmlFor="pais">País *</label>
              <select
                id="pais"
                name="pais"
                value={formData.pais}
                onChange={this.handleInputChange}
                className="form-control"
              >
                <option value="">Selecciona un país</option>
                <option value="España">España</option>
                <option value="México">México</option>
                <option value="Argentina">Argentina</option>
                <option value="Colombia">Colombia</option>
                <option value="Chile">Chile</option>
                <option value="Perú">Perú</option>
                <option value="Venezuela">Venezuela</option>
                <option value="Ecuador">Ecuador</option>
                <option value="Otro">Otro</option>
              </select>
              {this.validator.message('pais', formData.pais, 'required')}
            </div>

            {/* Mensaje */}
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={this.handleInputChange}
                className="form-control"
                rows="5"
                placeholder="Escribe tu mensaje aquí..."
              />
              {this.validator.message('mensaje', formData.mensaje, 'required|min:10|max:500')}
            </div>

            {/* Mensajes de estado */}
            {submitSuccess && (
              <div className="alert alert-success">
                ✅ ¡Formulario enviado exitosamente! Los datos se guardaron en Firebase.
              </div>
            )}

            {submitError && (
              <div className="alert alert-error">
                ❌ {submitError}
              </div>
            )}

            {/* Botón de envío */}
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Formulario'}
            </button>
          </form>

          {/* Información del ejercicio */}
          <div className="demo-info">
            <h3>📋 Conceptos Implementados:</h3>
            <ul>
              <li>✅ Formulario React con inputs controlados</li>
              <li>✅ Validación con simple-react-validator</li>
              <li>✅ Conexión a Firebase Firestore</li>
              <li>✅ Guardar datos en base de datos</li>
              <li>✅ Manejo de estados (loading, success, error)</li>
              <li>✅ Timestamp del servidor</li>
            </ul>

            <div className="firebase-setup">
              <h4>⚙️ Configuración de Firebase:</h4>
              <p>Para que este ejercicio funcione:</p>
              <ol>
                <li>Ve a <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">Firebase Console</a></li>
                <li>Crea un proyecto nuevo</li>
                <li>Habilita Firestore Database</li>
                <li>Copia las credenciales en <code>src/config/firebase.js</code></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ContactForm;
