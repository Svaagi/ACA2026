export interface Recipe {
  id: string;
  name: string;
  description?: string;
  instructions?: string;
  prepTimeMinutes?: number;
  cookTimeMinutes?: number;
  servings?: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  cuisine?: string;
  imageUrl?: string;
  tags: string[];
  createdAt: string;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  unitDefault?: string;
  description?: string;
  allergen: string | null;
  isVegan: boolean;
  substitute: string | null;
  imageUrl?: string;
}

export interface PageInfo {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedResult<ItemType> {
  itemList: ItemType[];
  pageInfo: PageInfo;
}
