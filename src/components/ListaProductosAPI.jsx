import React, { useState, useEffect } from 'react';

function ListaProductosAPI() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch('https://api.mystore.com/productos')
        .then((res) => res.json())
        .then((data) => {
            setProductos(data);
            setCargando(false);
    });
}, []);

    if (cargando) {
        return <p>Cargando productos...</p>
    }

    return (
        <ul>
        {productos.map((productos) => (
            <li key={productos.id}>{productos.nombre}</li>
        ))}
        </ul>
        )
    }

export default ListaProductosAPI;
