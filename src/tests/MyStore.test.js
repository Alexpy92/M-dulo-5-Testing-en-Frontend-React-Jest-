import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DetalleProducto from '../components/DetalleProducto';
import ListaProductos from '../components/ListaProductos';

const productosMock = [
    { id: 1, nombre: 'Producto 1', precio: 10, descripcion: 'Descripción del producto 1' },
    { id: 2, nombre: 'Producto 2', precio: 20, descripcion: 'Descripción del producto 2' },
];

// Contenedor de prueba para manejar el estado del producto seleccionado
function MyStoreTestWrapper() {
  const [productoSeleccionado, setProductoSeleccionado] = React.useState(null);
  const [carrito, setCarrito] = React.useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prevCarrito) => [...prevCarrito, producto]);
  };

  return (
    <div>
      <p>Carrito: {carrito.length}</p>
      <ListaProductos
        productos={productosMock}
        onSelectProducto={setProductoSeleccionado}
      />
      <DetalleProducto
        producto={productoSeleccionado}
        agregarAlCarrito={agregarAlCarrito}
      />
    </div>
  );
}

test('agrega un producto al carrito y actualiza el contador', () => {
    render(<MyStoreTestWrapper />);

    // Verifica que el contador de carrito esté inicialmente en 0
    expect(screen.getByText('Carrito: 0')).toBeInTheDocument();

    //Seleccionamos el primer producto
    const botonProducto = screen.getByText('Producto 1');
    fireEvent.click(botonProducto);

    // 3. Hacemos clic en "Agregar al carrito"
    const botonAgregar = screen.getByRole('button', { name: /Agregar al carrito/i });
    fireEvent.click(botonAgregar);

  // 4. Verificamos que el número de elementos en el carrito subió a 1
    expect(screen.getByText('Carrito: 1')).toBeInTheDocument();
});