
import React from 'react';
import type { DietaryRestriction } from '../types';

interface FilterSidebarProps {
  selectedFilters: DietaryRestriction[];
  onFilterChange: (filter: DietaryRestriction) => void;
}

const DIETARY_OPTIONS: { id: DietaryRestriction; label: string }[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten-Free' },
  { id: 'keto', label: 'Keto' },
  { id: 'dairy-free', label: 'Dairy-Free' },
];

const FilterSidebar: React.FC<FilterSidebarProps> = ({ selectedFilters, onFilterChange }) => {
  return (
    <aside className="w-full md:w-64 lg:w-72 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg h-fit">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Dietary Filters</h3>
      <div className="space-y-3">
        {DIETARY_OPTIONS.map((option) => (
          <label key={option.id} className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedFilters.includes(option.id)}
              onChange={() => onFilterChange(option.id)}
              className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-gray-700 dark:text-gray-300">{option.label}</span>
          </label>
        ))}
      </div>
    </aside>
  );
};

export default FilterSidebar;
