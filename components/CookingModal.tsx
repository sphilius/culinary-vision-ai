
import React, { useState, useEffect } from 'react';
import type { Recipe, Ingredient } from '../types';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { CloseIcon, PlayIcon, StopIcon } from './icons';

interface CookingModalProps {
  recipe: Recipe;
  fridgeIngredients: string[];
  onClose: () => void;
  onAddToShoppingList: (item: Ingredient) => void;
}

const CookingModal: React.FC<CookingModalProps> = ({ recipe, fridgeIngredients, onClose, onAddToShoppingList }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const { isSpeaking, speak, cancel } = useTextToSpeech();

  const missingIngredients = recipe.ingredients.filter(
    (ing) => !fridgeIngredients.some(fridgeIng => fridgeIng.toLowerCase().includes(ing.name.toLowerCase()))
  );

  useEffect(() => {
    // Stop speech when component unmounts or recipe changes
    return () => cancel();
  }, [recipe, cancel]);

  const handleSpeak = () => {
    if (isSpeaking) {
      cancel();
    } else {
      speak(recipe.instructions[currentStep]);
    }
  };

  const handleNextStep = () => {
    cancel();
    if (currentStep < recipe.instructions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handlePrevStep = () => {
    cancel();
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <header className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{recipe.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-white">
            <CloseIcon className="w-8 h-8"/>
          </button>
        </header>

        <div className="flex-grow overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <aside className="md:col-span-1 border-r-0 md:border-r border-gray-200 dark:border-gray-700 pr-0 md:pr-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Ingredients</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>{ing.quantity} {ing.name}</li>
              ))}
            </ul>
            {missingIngredients.length > 0 && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-400 mb-2">Missing Items</h3>
                    <ul className="space-y-2">
                        {missingIngredients.map((ing, i) => (
                            <li key={i} className="flex justify-between items-center">
                                <span className="text-gray-700 dark:text-gray-300">{ing.name} ({ing.quantity})</span>
                                <button 
                                    onClick={() => onAddToShoppingList(ing)}
                                    className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 font-semibold px-2 py-1 rounded hover:bg-indigo-200 dark:hover:bg-indigo-900"
                                >
                                    + Add
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
          </aside>
          
          <main className="md:col-span-2">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Instructions</h3>
            <div className="relative p-6 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <div className="absolute top-2 right-2 text-sm font-mono text-gray-500 dark:text-gray-400">
                {currentStep + 1} / {recipe.instructions.length}
              </div>
              <p className="text-2xl leading-relaxed text-gray-800 dark:text-gray-200 min-h-[150px]">
                {recipe.instructions[currentStep]}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <button 
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button onClick={handleSpeak} className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
                {isSpeaking ? <StopIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
              </button>
              <button
                onClick={handleNextStep}
                disabled={currentStep === recipe.instructions.length - 1}
                className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default CookingModal;
