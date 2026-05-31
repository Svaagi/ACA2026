import { Ingredient, PageInfo } from '../../../types';

export interface RawIngredient {
  id: string;
  name: string;
  category: string;
  unit_default?: string;
  description?: string;
  allergen?: string | null;
  is_vegan?: boolean;
  substitute?: string | null;
  image_url?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface UseIngredientsResult {
  ingredients: Ingredient[];
  pageInfo: PageInfo | null;
  isLoading: boolean;
  error: string | null;
}

export interface UseIngredientDetailResult {
  ingredient: Ingredient | null;
  isLoading: boolean;
  error: string | null;
}
