import React, { Component } from 'react';
import { Tabs, Tab, Container } from 'react-bootstrap';
import ProductList from './ejercicio1/ProductList';
import ContactForm from './ejercicio2/ContactForm';
import StyledApp from './ejercicio3/StyledApp';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: 'ejercicio1'
    };
  }

  render() {
    return (
      <div className="App">
        <header className="app-header">
          <Container>
            <h1 className="app-title">📚 Proyecto React - 3 Ejercicios Completos</h1>
            <p className="app-subtitle">Desarrollo de aplicaciones web con React, Firebase y Bootstrap</p>
          </Container>
        </header>

        <Container className="mt-4">
          <Tabs
            id="ejercicios-tabs"
            activeKey={this.state.activeTab}
            onSelect={(k) => this.setState({ activeTab: k })}
            className="mb-4 custom-tabs"
            fill
          >
            <Tab eventKey="ejercicio1" title="🛒 Ejercicio 1: Carrito">
              <ProductList />
            </Tab>
            
            <Tab eventKey="ejercicio2" title="📝 Ejercicio 2: Formulario">
              <ContactForm />
            </Tab>
            
            <Tab eventKey="ejercicio3" title="🎨 Ejercicio 3: Bootstrap & Firebase">
              <StyledApp />
            </Tab>
          </Tabs>
        </Container>

        <footer className="app-footer">
          <Container>
            <p className="mb-0">
              💻 Proyecto desarrollado con React • Firebase • Bootstrap
            </p>
            <p className="mb-0 small">
              Ejercicios: Props & Callbacks | Validación & Firestore | Auth & Storage
            </p>
          </Container>
        </footer>
      </div>
    );
  }
}

export default App;
