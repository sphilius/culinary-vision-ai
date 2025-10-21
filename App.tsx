
import React, { useState, useCallback, useMemo } from 'react';
import ImageUploader from './components/ImageUploader';
import FilterSidebar from './components/FilterSidebar';
import RecipeCard from './components/RecipeCard';
import CookingModal from './components/CookingModal';
import ShoppingList from './components/ShoppingList';
import { ChefHatIcon } from './components/icons';
import { analyzeImageAndSuggestRecipes } from './services/geminiService';
import type { Recipe, DietaryRestriction, AppStatus, Ingredient } from './types';

type Tab = 'recipes' | 'shoppingList';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [fridgeIngredients, setFridgeIngredients] = useState<string[]>([]);
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [shoppingList, setShoppingList] = useState<Ingredient[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('recipes');
  
  const [dietaryFilters, setDietaryFilters] = useState<DietaryRestriction[]>([]);

  const handleAnalyze = useCallback(async (file: File) => {
    setStatus('analyzing');
    setError(null);
    try {
      const { ingredients, recipes } = await analyzeImageAndSuggestRecipes(file, dietaryFilters);
      setFridgeIngredients(ingredients);
      setAllRecipes(recipes);
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setStatus('error');
    }
  }, [dietaryFilters]);
  
  const handleFilterChange = (filter: DietaryRestriction) => {
    setDietaryFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };
  
  // A re-analysis is needed if filters change after an initial generation
  const handleReAnalyzeWithNewFilters = useCallback(async (file: File) => {
    // This assumes the user has already uploaded a file, which we need to store.
    // For simplicity in this example, we ask the user to re-upload and re-analyze.
    // A more advanced implementation would store the `File` object in state.
    setStatus('idle');
    setAllRecipes([]);
    setFridgeIngredients([]);
    alert("Filters have changed. Please upload the image again to get recipes with the new dietary settings.");
  }, []);

  const filteredRecipes = useMemo(() => {
    // In this version, Gemini filters on the backend.
    // This is a placeholder for potential client-side filtering if needed.
    return allRecipes;
  }, [allRecipes]);

  const handleAddToShoppingList = useCallback((item: Ingredient) => {
    setShoppingList(prev => {
      // Avoid duplicates by name
      if (prev.some(i => i.name.toLowerCase() === item.name.toLowerCase())) {
        return prev;
      }
      return [...prev, item];
    });
  }, []);

  const handleRemoveFromShoppingList = (itemName: string) => {
    setShoppingList(prev => prev.filter(item => item.name !== itemName));
  };
  
  const handleClearShoppingList = () => {
      setShoppingList([]);
  };

  const resetApp = () => {
    setStatus('idle');
    setError(null);
    setFridgeIngredients([]);
    setAllRecipes([]);
    setSelectedRecipe(null);
    setDietaryFilters([]);
  };

  const renderContent = () => {
    if (status === 'error') {
      return (
        <div className="text-center p-8 bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-600 rounded-lg">
          <h3 className="text-xl font-semibold text-red-800 dark:text-red-200">Oops! Something went wrong.</h3>
          <p className="text-red-600 dark:text-red-300 mt-2">{error}</p>
          <button onClick={resetApp} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            Try Again
          </button>
        </div>
      );
    }
    
    if (status === 'idle' || status === 'analyzing' || status === 'generating') {
        return <ImageUploader onAnalyze={handleAnalyze} status={status} />;
    }

    if (status === 'success') {
      return (
        <div className="w-full flex flex-col md:flex-row gap-8">
          <FilterSidebar selectedFilters={dietaryFilters} onFilterChange={handleFilterChange} />
          <div className="flex-1">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Suggested Recipes</h2>
               <button onClick={resetApp} className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">Start Over</button>
            </div>
             <p className="mb-4 text-gray-600 dark:text-gray-400">
                Found ingredients: <span className="font-semibold">{fridgeIngredients.join(', ')}</span>.
            </p>
            {filteredRecipes.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredRecipes.map((recipe, index) => (
                    <RecipeCard key={index} recipe={recipe} onSelect={() => setSelectedRecipe(recipe)} />
                ))}
                </div>
            ) : (
                <p className="text-center py-12 text-gray-500 dark:text-gray-400">No recipes found for the selected criteria.</p>
            )}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ChefHatIcon className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Culinary Vision AI</h1>
          </div>
           <nav className="flex items-center gap-4 bg-gray-200 dark:bg-gray-700 p-1 rounded-full">
            <button 
                onClick={() => setActiveTab('recipes')}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${activeTab === 'recipes' ? 'bg-white dark:bg-gray-900 shadow' : 'text-gray-600 dark:text-gray-300'}`}
            >
                Recipes
            </button>
            <button 
                onClick={() => setActiveTab('shoppingList')}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors relative ${activeTab === 'shoppingList' ? 'bg-white dark:bg-gray-900 shadow' : 'text-gray-600 dark:text-gray-300'}`}
            >
                Shopping List
                {shoppingList.length > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-xs text-white">{shoppingList.length}</span>}
            </button>
           </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'recipes' ? renderContent() : <ShoppingList items={shoppingList} onRemoveItem={handleRemoveFromShoppingList} onClearList={handleClearShoppingList} />}
      </main>

      {selectedRecipe && (
        <CookingModal
          recipe={selectedRecipe}
          fridgeIngredients={fridgeIngredients}
          onClose={() => setSelectedRecipe(null)}
          onAddToShoppingList={handleAddToShoppingList}
        />
      )}
    </div>
  );
};

export default App;
