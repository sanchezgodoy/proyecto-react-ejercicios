# 🛒 Ejercicio 1: Carrito de Compras

## Descripción

Implementación de un carrito de compras funcional utilizando comunicación entre componentes padre-hijo en React.

## Objetivos Cumplidos

1. ✅ Crear un proyecto React
2. ✅ Diseñar componentes:
   - **Padre**: `ProductList` - lista de productos y gestión del carrito
   - **Hijo**: `ProductItem` - renderiza producto individual y botón
3. ✅ Implementar `map()` para listar productos
4. ✅ Manejar comunicación padre-hijo e hijo-padre usando props y callbacks
5. ✅ Actualizar el carrito con state y `this.setState()`

## Componentes

### ProductList.js (Componente Padre)

**Responsabilidades:**
- Mantener el estado de los productos disponibles
- Gestionar el estado del carrito de compras
- Calcular el total del carrito
- Proveer callbacks a los componentes hijos

**Estado:**
```javascript
{
  products: [...],  // Array de productos disponibles
  cart: [],        // Array de productos en el carrito
  total: 0         // Total del carrito
}
```

**Métodos principales:**
- `addToCart(product)`: Agrega un producto al carrito
- `removeFromCart(productId)`: Elimina un producto del carrito

### ProductItem.js (Componente Hijo)

**Responsabilidades:**
- Renderizar un producto individual
- Mostrar nombre, precio e icono del producto
- Proveer botón para agregar al carrito
- Comunicarse con el padre mediante callbacks

**Props recibidas:**
- `product`: Objeto con datos del producto (id, name, price, image)
- `onAddToCart`: Callback para notificar al padre cuando se agrega un producto

## Flujo de Comunicación

```
ProductList (Padre)
    │
    ├─── Estado: products, cart, total
    │
    ├─── map() sobre products
    │    │
    │    └──> ProductItem (Hijo)
    │         │
    │         ├── Recibe: product (prop)
    │         ├── Recibe: onAddToCart (callback)
    │         │
    │         └── onClick → llama onAddToCart(product)
    │
    └─── addToCart() actualiza state con setState()
```

## Conceptos Clave Implementados

### 1. Props (Padre → Hijo)
```javascript
<ProductItem
  key={product.id}
  product={product}           // Pasando datos
  onAddToCart={this.addToCart} // Pasando función
/>
```

### 2. Callbacks (Hijo → Padre)
```javascript
// En ProductItem (hijo)
handleAddClick = () => {
  this.props.onAddToCart(this.props.product);
};
```

### 3. State Management con setState()
```javascript
this.setState(prevState => {
  // Lógica de actualización
  return {
    cart: newCart,
    total: newTotal
  };
});
```

### 4. Método map()
```javascript
{products.map(product => (
  <ProductItem
    key={product.id}
    product={product}
    onAddToCart={this.addToCart}
  />
))}
```

## Funcionalidades

1. **Ver productos disponibles**: Grid responsive con 6 productos
2. **Agregar al carrito**: Clic en botón "Agregar al Carrito"
3. **Incrementar cantidad**: Si el producto ya existe, aumenta cantidad
4. **Ver carrito**: Sidebar con productos, cantidades y precios
5. **Remover del carrito**: Botón X para eliminar productos
6. **Calcular total**: Actualización automática del total

## Estilos

- **ProductList.css**: Estilos del contenedor, grid de productos y carrito
- **ProductItem.css**: Estilos de tarjetas de productos y botones

## Pruebas Sugeridas

1. Agregar un producto al carrito
2. Agregar el mismo producto varias veces (verificar incremento de cantidad)
3. Agregar múltiples productos diferentes
4. Remover productos del carrito
5. Verificar cálculo correcto del total
6. Probar en diferentes tamaños de pantalla (responsive)

## Posibles Mejoras

- Persistencia en localStorage
- Animaciones al agregar/remover productos
- Filtros y búsqueda de productos
- Límite de stock
- Descuentos y cupones
- Proceso de checkout
