import '@testing-library/jest-dom';
import { screen } from '@testing-library/react';
import {
    productosMock,
    renderTienda,
    seleccionarProducto,
    agregarProductoActualAlCarrito,
    completarCompra,
} from './helpers/storeHelpers';

describe('MyStore - Flujo de compra y carrito', () => {
    beforeEach(() => {
    renderTienda();
    });

describe('Estado inicial', () => {
        test('muestra el carrito en 0, sin botón de finalizar ni mensaje de éxito', () => {
            expect(screen.getByText('Carrito: 0')).toBeInTheDocument();
            expect(screen.queryByRole('button', { name: /Finalizar compra/i })).not.toBeInTheDocument();
            expect(screen.queryByText('¡Compra realizada con éxito!')).not.toBeInTheDocument();
    });
});

describe('Selección y carrito', () => {
    test('muestra el detalle del producto seleccionado', () => {
    const producto = productosMock[0];

    seleccionarProducto(producto.nombre);

    expect(screen.getByText(`Precio: $${producto.precio}`)).toBeInTheDocument();
    expect(screen.getByText(`Descripción: ${producto.descripcion}`)).toBeInTheDocument();
});

test('agrega un producto al carrito y habilita el botón de finalizar compra', () => {
    seleccionarProducto(productosMock[0].nombre);
    agregarProductoActualAlCarrito();

    expect(screen.getByText('Carrito: 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Finalizar compra/i })).toBeInTheDocument();
    });
});

describe('Finalización de compra', () => {
    test('vacía el carrito y muestra confirmación al completar la compra', () => {
    seleccionarProducto(productosMock[0].nombre);
    agregarProductoActualAlCarrito();
    completarCompra();

    expect(screen.getByText('Carrito: 0')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Finalizar compra/i })).not.toBeInTheDocument();
    expect(screen.getByText('¡Compra realizada con éxito!')).toBeInTheDocument();
    });
    });
});