import { FilterOption } from '../types';

export const RECIPE_CATEGORY_OPTIONS: FilterOption[] = [
  { label: 'All categories', value: '' },
  { label: 'Predjedlo', value: 'Predjedlo' },
  { label: 'Hlavne jedlo', value: 'Hlavne jedlo' },
  { label: 'Dezert', value: 'Dezert' },
  { label: 'Polievka', value: 'Polievka' },
  { label: 'Napoj', value: 'Napoj' },
];

export const RECIPE_DIFFICULTY_OPTIONS: FilterOption[] = [
  { label: 'All difficulties', value: '' },
  { label: 'Easy', value: 'Easy' },
  { label: 'Medium', value: 'Medium' },
  { label: 'Hard', value: 'Hard' },
];
