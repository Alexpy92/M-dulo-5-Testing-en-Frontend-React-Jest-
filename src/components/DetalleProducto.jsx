import React from 'react';

function DetalleProducto({ producto, agregarAlCarrito }) {
    if (!producto) {
        return <p>Seleccione un producto para ver los detalles.</p>;
    }

    return (
        <div>
            <h2>{producto.nombre}</h2>
            <p>Precio: ${producto.precio}</p>
            <p>Descripción: {producto.descripcion}</p>
            <button onClick={() => agregarAlCarrito(producto)}>
            Agregar al carrito
            </button>
        </div>
    );
}

export default DetalleProducto;