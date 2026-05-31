import { PageInfo, Recipe } from 'types';

export interface RawRecipe {
  id: string;
  name: string;
  description?: string;
  instructions?: string;
  prep_time_minutes?: number;
  cook_time_minutes?: number;
  servings?: number;
  difficulty: string;
  category: string;
  cuisine?: string;
  image_url?: string;
  tags?: string[];
  created_at?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface UseRecipesResult {
  recipes: Recipe[];
  pageInfo: PageInfo | null;
  isLoading: boolean;
  error: string | null;
}

export interface UseRecipeDetailResult {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
}
