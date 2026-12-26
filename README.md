# Módulo 5: Testing en Frontend (React + Jest)

Proyecto práctico de pruebas automatizadas en React para el Módulo 5 de Escuela Musk, cubriendo pruebas unitarias, pruebas de componentes con snapshots, pruebas de integración (estado y consumo asíncrono de API), pruebas de aceptación (flujo completo de compra) y refactorización con *helpers*.

## 🛠️ Tecnologías utilizadas

- **React** (Componentes funcionales y Hooks: `useState`, `useEffect`)
- **Jest** (Framework de testing, *mocks*, snapshots y reporte de cobertura)
- **React Testing Library** (`@testing-library/react`)
- **Jest DOM** (`@testing-library/jest-dom`)
- **Babel** (Transpilación de JSX y ES Modules para Jest)

## 📁 Estructura del proyecto

```text
Ejercicio Mod 5/
├── esPar.js
├── esPar.test.js
├── suma.js
├── suma.test.js
├── src/
│   ├── components/
│   │   ├── Contador.jsx
│   │   ├── DetalleProducto.jsx
│   │   ├── ListaProductos.jsx
│   │   ├── ListaProductosAPI.jsx
│   │   ├── PerfilUsuario.jsx
│   │   └── Saludo.jsx
│   └── tests/
│       ├── helpers/
│       │   └── storeHelpers.js
│       ├── Contador.test.js
│       ├── FlujoCompra.test.js
│       ├── ListaProductosAPI.test.js
│       ├── MyStore.test.js
│       ├── PerfilUsuario.test.js
│       └── Saludo.test.js
├── package.json
└── README.md