import { ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { EmptyState, ErrorMessage, LoadingSpinner, Pagination } from '../../components';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../../constants';
import { IngredientCard } from './components';
import { INGREDIENT_CATEGORY_OPTIONS } from './constants';
import { useIngredients } from './hooks';

const IngredientListView = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(DEFAULT_PAGE);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const { ingredients, pageInfo, isLoading, error } = useIngredients(
    page,
    DEFAULT_PAGE_SIZE,
  );

  const visibleIngredients = ingredients.filter((ingredient) => {
    return selectedCategory === '' || ingredient.category === selectedCategory;
  });

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value);
    setPage(DEFAULT_PAGE);
  };

  const handleSelectIngredient = (ingredientId: string) => {
    navigate(`/ingredients/${ingredientId}`);
  };

  const showPagination =
    pageInfo !== null && pageInfo.total > pageInfo.pageSize;
  const showEmptyState =
    !isLoading && !error && visibleIngredients.length === 0;

  return (
    <section>
      <h1 className="page-title">Ingredients</h1>

      {!isLoading && (
        <div className="filters">
          <select
            className="filter-select"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            {INGREDIENT_CATEGORY_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {error && <ErrorMessage message={error} />}
      {isLoading && <LoadingSpinner />}
      {showEmptyState && <EmptyState message="No ingredients found." />}

      {visibleIngredients.length > 0 && (
        <div className="grid">
          {visibleIngredients.map((ingredient) => (
            <IngredientCard
              key={ingredient.id}
              ingredient={ingredient}
              onSelect={() => handleSelectIngredient(ingredient.id)}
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

export default IngredientListView;
