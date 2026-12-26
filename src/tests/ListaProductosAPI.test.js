import React from "react";
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ListaProductosAPI from "../components/ListaProductosAPI";

const productosMock = [
    { id: 1, nombre: 'Laptop' },
    { id: 2, nombre: 'Teclado'},
];

beforeEach(() => {
    global.fetch = jest.fn(() =>
    Promise.resolve({
        json: () => Promise.resolve(productosMock),
    })
    );
});

afterEach(() => {
    jest.restoreAllMocks();
});

test('muestra los productos obtenidos de la API', async () => {
    render(<ListaProductosAPI />);

    // Al inicio se muestra el estado de la carga
    expect(screen.getByText('Cargando productos...')).toBeInTheDocument();

    // Esperamos que se resuelva y se muestren los productos
    await waitFor(() => {
        expect(screen.getByText('Laptop')).toBeInTheDocument();
        expect(screen.getByText('Teclado')).toBeInTheDocument();
    });

    // Verificamos que fetch se llamo con la url esperada
    expect(global.fetch).toHaveBeenCalledWith('https://api.mystore.com/productos');
});