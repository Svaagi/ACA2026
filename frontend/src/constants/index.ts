export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;

export const RADIX_DECIMAL = 10;

export const DIFFICULTY_BADGE_CLASS: Record<string, string> = {
  Easy: 'badge-green',
  Medium: 'badge-orange',
  Hard: 'badge-red',
};

export const ROUTES = {
  recipes: '/recipes',
  recipeDetail: '/recipes/:id',
  ingredients: '/ingredients',
  ingredientDetail: '/ingredients/:id',
};

export const API_ENDPOINTS = {
  recipeList: '/recipe/list',
  recipeGet: '/recipe/get',
  ingredientList: '/ingredient/list',
  ingredientGet: '/ingredient/get',
};
