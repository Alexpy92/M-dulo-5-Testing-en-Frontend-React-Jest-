import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PerfilUsuario from '../components/PerfilUsuario';

test('renderiza la información del usuario y si coincide con el snapshot', () => {
    const usuarioMock = {
        nombre: 'Juan Pérez',
        foto: 'https://example.com/foto.jpg',
        descripcion: 'Desarrollador web apasionado por la tecnología.'
    };

    const { asFragment } = render(<PerfilUsuario usuario={usuarioMock} />);

    //Verificamos que los elementos que rendericen correctamente
    expect(screen.getByText(usuarioMock.nombre)).toBeInTheDocument();
    expect(screen.getByAltText(`Foto del usuario`)).toHaveAttribute('src', usuarioMock.foto);
    expect(screen.getByText(usuarioMock.descripcion)).toBeInTheDocument();
    
    expect(asFragment()).toMatchSnapshot();
});