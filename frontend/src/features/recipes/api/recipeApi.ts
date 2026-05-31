import { API_ENDPOINTS } from '../../../constants';
import { PaginatedResult, Recipe } from '../../../types';
import { buildQueryString, requestJson } from '../../../utils';
import { RawRecipe } from '../types';

const ALLOWED_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const normalizeDifficulty = (value: string): Recipe['difficulty'] => {
  if (ALLOWED_DIFFICULTIES.includes(value)) {
    return value as Recipe['difficulty'];
  }
  return 'Easy';
};

const mapRecipe = (raw: RawRecipe): Recipe => ({
  id: raw.id,
  name: raw.name,
  description: raw.description,
  instructions: raw.instructions,
  prepTimeMinutes: raw.prep_time_minutes,
  cookTimeMinutes: raw.cook_time_minutes,
  servings: raw.servings,
  difficulty: normalizeDifficulty(raw.difficulty),
  category: raw.category,
  cuisine: raw.cuisine,
  imageUrl: raw.image_url,
  tags: raw.tags ?? [],
  createdAt: raw.created_at ?? '',
});

export const fetchRecipes = async (
  page: number,
  pageSize: number,
): Promise<PaginatedResult<Recipe>> => {
  try {
    const query = buildQueryString({ page, pageSize });
    const result = await requestJson<PaginatedResult<RawRecipe>>(
      `${API_ENDPOINTS.recipeList}?${query}`,
    );
    return {
      itemList: result.itemList.map(mapRecipe),
      pageInfo: result.pageInfo,
    };
  } catch {
    throw new Error('Unable to load recipes. Is the backend running?');
  }
};

export const fetchRecipeById = async (id: string): Promise<Recipe> => {
  try {
    const query = buildQueryString({ id });
    const raw = await requestJson<RawRecipe>(
      `${API_ENDPOINTS.recipeGet}?${query}`,
    );
    return mapRecipe(raw);
  } catch {
    throw new Error('Unable to load this recipe.');
  }
};
