import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Contador from '../components/Contador';

test('incrementa el contador al hacer click en el botón', () => {
    render(<Contador />);

    // Verifica que el contador inicial sea 0
    expect(screen.getByText('Contador: 0')).toBeInTheDocument();

    // Simula un click en el botón de incrementar
    const button = screen.getByRole('button', { name: /Sumar/i });
    fireEvent.click(button);

    // Verifica que el contador se haya incrementado a 1
    expect(screen.getByText('Contador: 1')).toBeInTheDocument();
});

test('coincide con el snapshot', () => {
    const { asFragment } = render(<Contador />);
    expect(asFragment()).toMatchSnapshot();
});