
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: () => void;
}

const difficultyColor = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
  switch (difficulty) {
    case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
  }
};

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
      <img className="w-full h-48 object-cover" src={`https://picsum.photos/seed/${recipe.name}/400/300`} alt={recipe.name} />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{recipe.name}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${difficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
          <span>{recipe.prepTime} min</span>
          <span>~{recipe.calories} kcal</span>
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 flex-grow">
          {recipe.ingredients.slice(0, 4).map(ing => ing.name).join(', ')}...
        </p>
        <button
          onClick={onSelect}
          className="mt-auto w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-300"
        >
          View Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
