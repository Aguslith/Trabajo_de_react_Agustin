// src/contexts/AppContext.jsx
import { createContext, useReducer } from 'react';

// Crea el contexto
const AppContext = createContext();

const initialState = {
  products: [],
  loading: false,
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
      return { ...state, products: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        )
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SHOW_ALERT':
      return { ...state, alert: { ...action.payload, open: true } };
    case 'HIDE_ALERT':
      return { ...state, alert: { ...state.alert, open: false } };
    default:
      return state;
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// El hook useAppContext se ha movido a useAppContext.js

// Exporta el contexto por si necesitas usarlo directamente
export default AppContext;