import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Saludo from '../components/Saludo';

test('renderiza correctamente el saludo con el nombre proporcionado', () => {
    render(<Saludo nombre="Juan" />);
    const saludoElement = screen.getByText(/Hola, Juan!/i);
    expect(saludoElement).toBeInTheDocument();
});
