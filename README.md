# Sistema de Gestión de Inventario - Frontend

Esta es una aplicación React frontend para gestionar el inventario de productos, conectada a una API de Node.js.

## Características

- Gestión completa de productos (crear, leer, actualizar, eliminar)
- Control de stock con actualizaciones en tiempo real
- Búsqueda y filtrado de productos
- Dashboard con métricas del inventario
- Interfaz responsiva con Material UI
- Alertas y notificaciones del sistema

## Tecnologías Utilizadas

- **React 18**: Biblioteca principal para la interfaz de usuario
- **Material UI**: Librería de componentes para la interfaz
- **React Router DOM**: Manejo de rutas y navegación
- **Hooks de React**:
  - useState: Para gestión de estado local
  - useEffect: Para efectos secundarios y llamadas a API
  - useCallback: Para memoizar funciones y optimizar rendimiento
  - useReducer: Para gestión de estado complejo en el contexto
  - useContext: Para compartir estado entre componentes
- **memo**: Para optimizar renderizados y evitar re-renderizados innecesarios

## Justificación de Tecnologías

- **Material UI**: Elegido por su diseño consistente, amplia variedad de componentes y excelente soporte para temas y personalización. Facilita la creación de interfaces profesionales y responsivas.

- **React Router DOM**: Necesario para una aplicación de una sola página (SPA) con múltiples vistas y navegación entre ellas.

- **Context API + useReducer**: En lugar de Redux para aplicaciones de tamaño medio, proporciona una gestión de estado global más simple y con menos boilerplate.

- **Hooks personalizados**: Para separar la lógica de negocio de los componentes de UI, haciendo el código más mantenible y testeable.

## Estructura del Proyecto
