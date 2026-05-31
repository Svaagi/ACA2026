import './recipe.css';

import { useParams } from 'react-router-dom';

import { BackButton, ErrorMessage, LoadingSpinner } from '../../components';
import { RecipeDetailContent } from './components';
import { useRecipeDetail } from './hooks';

const RecipeDetailView = () => {
  const { id } = useParams<{ id: string }>();
  const { recipe, isLoading, error } = useRecipeDetail(id ?? '');

  return (
    <section className="detail">
      <BackButton />

      {error && <ErrorMessage message={error} />}
      {isLoading && <LoadingSpinner />}

      {!isLoading && !error && recipe && <RecipeDetailContent recipe={recipe} />}
    </section>
  );
};

export default RecipeDetailView;
