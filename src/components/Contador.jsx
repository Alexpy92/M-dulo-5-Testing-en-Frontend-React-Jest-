import React, { useState } from 'react';

const Contador = () => {
const [contador, setContador] = useState(0);

const incrementar = () => {
    setContador((prevContador) => prevContador + 1);
};

return (
    <div>
        <p>Contador: {contador}</p>
        <button onClick={incrementar}>Sumar</button>
    </div>
    );
}

export default Contador;