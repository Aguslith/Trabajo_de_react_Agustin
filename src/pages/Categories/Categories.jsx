// src/pages/Categories/Categories.jsx
// ✅ Solo importar lo que necesitas
import { useState, useEffect } from 'react';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const mockCategories = [
    { id: 1, name: 'Electrónicos', count: 15 },
    { id: 2, name: 'Ropa', count: 8 },
    { id: 3, name: 'Hogar', count: 12 },
    { id: 4, name: 'Deportes', count: 6 },
    { id: 5, name: 'Libros', count: 20 }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setCategories(mockCategories);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Categorías</h2>
        <div className="animate-pulse space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-6 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Categorías</h2>
      <div className="space-y-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`block w-full text-left px-3 py-2 rounded transition ${
            selectedCategory === null 
              ? 'bg-blue-100 text-blue-600 font-medium' 
              : 'hover:bg-gray-100 text-gray-700'
          }`}
        >
          Todas las categorías
        </button>
        
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`block w-full text-left px-3 py-2 rounded transition ${
              selectedCategory === category.id
                ? 'bg-blue-100 text-blue-600 font-medium'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <div className="flex justify-between items-center">
              <span>{category.name}</span>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                {category.count}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;