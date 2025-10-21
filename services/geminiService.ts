
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe, DietaryRestriction } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipes: {
      type: Type.ARRAY,
      description: "A list of 3 to 5 suggested recipes.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the recipe." },
          difficulty: { type: Type.STRING, description: "Difficulty level: 'Easy', 'Medium', or 'Hard'." },
          prepTime: { type: Type.NUMBER, description: "Estimated preparation time in minutes." },
          calories: { type: Type.NUMBER, description: "Estimated calorie count per serving." },
          ingredients: {
            type: Type.ARRAY,
            description: "List of all required ingredients for the recipe.",
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the ingredient." },
                quantity: { type: Type.STRING, description: "Amount of the ingredient (e.g., '2 cups', '1 tbsp')." },
              },
              required: ["name", "quantity"]
            }
          },
          instructions: {
            type: Type.ARRAY,
            description: "Step-by-step cooking instructions.",
            items: { type: Type.STRING }
          }
        },
        required: ["name", "difficulty", "prepTime", "calories", "ingredients", "instructions"]
      }
    }
  },
  required: ["recipes"]
};

export const analyzeImageAndSuggestRecipes = async (
  imageFile: File,
  dietaryFilters: DietaryRestriction[]
): Promise<{ ingredients: string[]; recipes: Recipe[] }> => {
  try {
    // Step 1: Analyze image to identify ingredients
    const imagePart = await fileToGenerativePart(imageFile);
    
    const ingredientsResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          imagePart,
          { text: "Analyze this image of a refrigerator's contents. Identify all visible, distinct food ingredients. Return only a comma-separated list of the ingredients you see. For example: eggs, milk, cheese, lettuce, tomatoes." }
        ],
      },
    });

    const ingredientsText = ingredientsResponse.text;
    const ingredients = ingredientsText.split(',').map(item => item.trim()).filter(Boolean);

    if (ingredients.length === 0) {
      throw new Error("No ingredients could be identified in the image.");
    }

    // Step 2: Generate recipes based on ingredients and filters
    const dietaryPrompt = dietaryFilters.length > 0
      ? `The user has the following dietary restrictions: ${dietaryFilters.join(', ')}. Please ensure all recipes adhere to these.`
      : "The user has no specific dietary restrictions.";
      
    const recipePrompt = `
      Based on the following ingredients found in a fridge: ${ingredients.join(', ')}.
      ${dietaryPrompt}
      Suggest a few creative and delicious recipes. For each recipe, provide all the required details. The final output must be a JSON object that strictly follows the provided schema.
    `;

    const recipesResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [{ text: recipePrompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });
    
    const recipesJson = JSON.parse(recipesResponse.text);
    const recipes: Recipe[] = recipesJson.recipes;

    return { ingredients, recipes };

  } catch (error) {
    console.error("Error in Gemini service:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get suggestions from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI.");
  }
};
