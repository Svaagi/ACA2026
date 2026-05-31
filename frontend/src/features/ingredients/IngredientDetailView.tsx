import './ingredient.css';

import { useParams } from 'react-router-dom';

import { BackButton, ErrorMessage, LoadingSpinner } from '../../components';
import { useIngredientDetail } from './hooks';

const IngredientDetailView = () => {
  const { id } = useParams<{ id: string }>();
  const { ingredient, isLoading, error } = useIngredientDetail(id ?? '');

  return (
    <section className="detail">
      <BackButton />

      {error && <ErrorMessage message={error} />}
      {isLoading && <LoadingSpinner />}

      {!isLoading && !error && ingredient && (
        <article className="detail-body">
          {ingredient.imageUrl && (
            <img
              className="detail-image"
              src={ingredient.imageUrl}
              alt={ingredient.name}
            />
          )}

          <h1 className="detail-title">{ingredient.name}</h1>

          <div className="detail-badges">
            <span className="badge badge-blue">{ingredient.category}</span>
            {ingredient.isVegan && (
              <span className="badge badge-green">Vegan</span>
            )}
            {ingredient.allergen !== null && (
              <span className="badge badge-red">
                Allergen: {ingredient.allergen}
              </span>
            )}
          </div>

          <ul className="detail-meta">
            {ingredient.unitDefault && (
              <li>Default unit: {ingredient.unitDefault}</li>
            )}
            {ingredient.substitute !== null && (
              <li>Substitute: {ingredient.substitute}</li>
            )}
          </ul>

          {ingredient.description && (
            <p className="detail-description">{ingredient.description}</p>
          )}
        </article>
      )}
    </section>
  );
};

export default IngredientDetailView;
