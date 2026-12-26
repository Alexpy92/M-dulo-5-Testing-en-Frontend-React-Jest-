import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ListaProductos from '../../components/ListaProductos';
import DetalleProducto from '../../components/DetalleProducto';

export const productosMock = [

{ id: 1, nombre:'Auriculares', precio: 50, descripcion: 'Sonido envolvente'},
{ id: 2, nombre:'Ratón Gamer', precio: 30, descripcion: 'Alta precisión'},
];

function TiendaWrapper() {
    const [productoSeleccionado, setProductosSeleccionado] = useState(null);
    const [carrito, setCarrito] = useState([]);
    const [compraRealizada, setCompraRealizada] = useState(false);

    const agregarAlCarrito = (producto) => {
        setCarrito((prevCarrito) => [...prevCarrito, producto]);
        setCompraRealizada(false);
    };

    const finalizarCompra = () => {
        setCarrito([]);
        setCompraRealizada(true);
    };

    return (
        <div>
            <h1>MyStore</h1>
            <p>Carrito: {carrito.length}</p>
            <ListaProductos
            productos={productosMock}
            onSelectProducto={setProductosSeleccionado}
            />
            <DetalleProducto
            producto={productoSeleccionado}
            agregarAlCarrito={agregarAlCarrito}
            />
            {carrito.length > 0 && (
                <button onClick={finalizarCompra}>Finalizar compra</button>
            )}
            {compraRealizada && <p>¡Compra realizada con éxito!</p>}
        </div>
    );
}

export function renderTienda() {
    return render(<TiendaWrapper />);
}

export function seleccionarProducto(nombreProducto) {
    fireEvent.click(screen.getByRole('button', { name: nombreProducto }));
}

export function agregarProductoActualAlCarrito() {
    fireEvent.click(screen.getByRole('button', { name: /Agregar al carrito/i }));
}

export function completarCompra() {
    fireEvent.click(screen.getByRole('button', { name: /Finalizar compra/i }))
}