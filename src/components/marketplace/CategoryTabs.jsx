import React from 'react';

const CategoryTabs = ({ activeCategory, onCategoryChange }) => {
  const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Spices'];

  return (
    <div className="flex flex-wrap gap-2.5 justify-center mb-10">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border ${
              isActive
                ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/10 scale-105'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;
