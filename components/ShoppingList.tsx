
import React from 'react';
import type { Ingredient } from '../types';

interface ShoppingListProps {
  items: Ingredient[];
  onRemoveItem: (itemName: string) => void;
  onClearList: () => void;
}

const ShoppingList: React.FC<ShoppingListProps> = ({ items, onRemoveItem, onClearList }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Shopping List</h2>
        {items.length > 0 && (
          <button 
            onClick={onClearList}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Clear All
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">Your shopping list is empty.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={`${item.name}-${index}`} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <span className="font-medium text-gray-800 dark:text-gray-200">{item.name}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">({item.quantity})</span>
              </div>
              <button onClick={() => onRemoveItem(item.name)} className="text-red-500 hover:text-red-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ShoppingList;
