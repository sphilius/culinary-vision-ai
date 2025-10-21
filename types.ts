
export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  calories: number;
  ingredients: Ingredient[];
  instructions: string[];
}

export type DietaryRestriction = 'vegetarian' | 'vegan' | 'gluten-free' | 'keto' | 'dairy-free';

export type AppStatus = 'idle' | 'analyzing' | 'generating' | 'success' | 'error';
