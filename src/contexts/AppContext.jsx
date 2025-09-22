import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const mockProducts = [
  {
    id: 1,
    nombre: "Laptop HP Pavilion",
    descripcion: "Laptop HP Pavilion 15.6 pulgadas, 8GB RAM, 512GB SSD",
    categoria: "Tecnología",
    precio: 899.99,
    stock: 3,
    sku: "TECH-001",
    proveedor: "HP Inc.",
    fechaCreacion: "2024-01-15"
  },
  {
    id: 2,
    nombre: "Mouse Inalámbrico Logitech",
    descripcion: "Mouse inalámbrico ergonómico con receptor USB",
    categoria: "Tecnología",
    precio: 29.99,
    stock: 15,
    sku: "TECH-002",
    proveedor: "Logitech",
    fechaCreacion: "2024-02-10"
  }
];

const initialState = {
  products: [],
  loading: true,
  error: null,
  alert: {
    open: false,
    message: '',
    severity: 'info'
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false };
    case 'ADD_PRODUCT':
      return { 
        ...state, 
        products: [...state.products, action.payload],
        alert: { message: 'Producto creado', severity: 'success', open: true }
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? action.payload : p),
        alert: { message: 'Producto actualizado', severity: 'success', open: true }
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
        alert: { message: 'Producto eliminado', severity: 'success', open: true }
      };
    case 'SHOW_ALERT':
      return { ...state, alert: { ...action.payload, open: true } };
    case 'HIDE_ALERT':
      return { ...state, alert: { ...state.alert, open: false } };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Cargar datos mock al iniciar
  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular delay
      dispatch({ type: 'SET_PRODUCTS', payload: mockProducts });
    };
    
    loadData();
  }, []);

  const value = {
    state,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// ✅ EXPORTACIÓN CORRECTA DEL HOOK
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe ser usado dentro de un AppProvider');
  }
  return context;
}

export default AppContext;