import React from 'react';

function PerfilUsuario({ usuario }) {
    return (
        <div className="perfil-usuario">
            <h2>{usuario.nombre}</h2>
            <img src={usuario.foto} alt="Foto del usuario" />
            <p>{usuario.descripcion}</p>
        </div>
    );
}

export default PerfilUsuario;