import { ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { EmptyState, ErrorMessage, LoadingSpinner, Pagination } from '../../components';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../../constants';
import { RecipeCard } from './components';
import {
  RECIPE_CATEGORY_OPTIONS,
  RECIPE_DIFFICULTY_OPTIONS,
} from './constants';
import { useRecipes } from './hooks';

const RecipeListView = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(DEFAULT_PAGE);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');

  const { recipes, pageInfo, isLoading, error } = useRecipes(
    page,
    DEFAULT_PAGE_SIZE,
  );

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      selectedCategory === '' || recipe.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === '' || recipe.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value);
    setPage(DEFAULT_PAGE);
  };

  const handleDifficultyChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedDifficulty(event.target.value);
    setPage(DEFAULT_PAGE);
  };

  const handleSelectRecipe = (recipeId: string) => {
    navigate(`/recipes/${recipeId}`);
  };

  const showPagination =
    pageInfo !== null && pageInfo.total > pageInfo.pageSize;
  const showEmptyState = !isLoading && !error && visibleRecipes.length === 0;

  return (
    <section>
      <h1 className="page-title">Recipes</h1>

      {!isLoading && (
        <div className="filters">
          <select
            className="filter-select"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            {RECIPE_CATEGORY_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={selectedDifficulty}
            onChange={handleDifficultyChange}
          >
            {RECIPE_DIFFICULTY_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {error && <ErrorMessage message={error} />}
      {isLoading && <LoadingSpinner />}
      {showEmptyState && <EmptyState message="No recipes found." />}

      {visibleRecipes.length > 0 && (
        <div className="grid">
          {visibleRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onSelect={() => handleSelectRecipe(recipe.id)}
            />
          ))}
        </div>
      )}

      {showPagination && pageInfo !== null && (
        <Pagination
          page={pageInfo.page}
          pageSize={pageInfo.pageSize}
          total={pageInfo.total}
          onPageChange={setPage}
        />
      )}
    </section>
  );
};

export default RecipeListView;
