import React from 'react';

function ListaProductos({ productos, onSelectProducto }) {
    return (
        <ul>
            {productos.map((producto) => (
                <li key={producto.id}>
                    <button onClick={() => onSelectProducto(producto)}>
                        {producto.nombre}
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default ListaProductos;