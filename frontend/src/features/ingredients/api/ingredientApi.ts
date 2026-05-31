import { API_ENDPOINTS } from '../../../constants';
import { Ingredient, PaginatedResult } from '../../../types';
import { buildQueryString, requestJson } from '../../../utils';
import { RawIngredient } from '../types';

const mapIngredient = (raw: RawIngredient): Ingredient => ({
  id: raw.id,
  name: raw.name,
  category: raw.category,
  unitDefault: raw.unit_default,
  description: raw.description,
  allergen: raw.allergen ?? null,
  isVegan: raw.is_vegan ?? false,
  substitute: raw.substitute ?? null,
  imageUrl: raw.image_url,
});

export const fetchIngredients = async (
  page: number,
  pageSize: number,
): Promise<PaginatedResult<Ingredient>> => {
  try {
    const query = buildQueryString({ page, pageSize });
    const result = await requestJson<PaginatedResult<RawIngredient>>(
      `${API_ENDPOINTS.ingredientList}?${query}`,
    );
    return {
      itemList: result.itemList.map(mapIngredient),
      pageInfo: result.pageInfo,
    };
  } catch {
    throw new Error('Unable to load ingredients. Is the backend running?');
  }
};

export const fetchIngredientById = async (
  id: string,
): Promise<Ingredient> => {
  try {
    const query = buildQueryString({ id });
    const raw = await requestJson<RawIngredient>(
      `${API_ENDPOINTS.ingredientGet}?${query}`,
    );
    return mapIngredient(raw);
  } catch {
    throw new Error('Unable to load this ingredient.');
  }
};
