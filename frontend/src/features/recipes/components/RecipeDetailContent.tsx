import { DIFFICULTY_BADGE_CLASS } from '../../../constants';
import { Recipe } from '../../../types';

interface RecipeDetailContentProps {
  recipe: Recipe;
}

const splitInstructions = (instructions: string): string[] =>
  instructions
    .split('\n')
    .map((step) => step.trim())
    .filter((step) => step.length > 0);

const RecipeDetailContent = ({ recipe }: RecipeDetailContentProps) => {
  const badgeClass = DIFFICULTY_BADGE_CLASS[recipe.difficulty] ?? 'badge-blue';
  const instructionSteps = splitInstructions(recipe.instructions ?? '');

  return (
    <article className="detail-body">
      {recipe.imageUrl && (
        <img className="detail-image" src={recipe.imageUrl} alt={recipe.name} />
      )}

      <h1 className="detail-title">{recipe.name}</h1>

      <div className="detail-badges">
        <span className={`badge ${badgeClass}`}>{recipe.difficulty}</span>
        <span className="badge badge-blue">{recipe.category}</span>
        {recipe.cuisine && (
          <span className="badge badge-blue">{recipe.cuisine}</span>
        )}
      </div>

      <ul className="detail-meta">
        {recipe.prepTimeMinutes !== undefined && (
          <li>Prep time: {recipe.prepTimeMinutes} min</li>
        )}
        {recipe.cookTimeMinutes !== undefined && (
          <li>Cook time: {recipe.cookTimeMinutes} min</li>
        )}
        {recipe.servings !== undefined && <li>Servings: {recipe.servings}</li>}
      </ul>

      {recipe.description && (
        <p className="detail-description">{recipe.description}</p>
      )}

      {recipe.tags.length > 0 && (
        <div className="detail-section">
          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            {recipe.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      )}

      {instructionSteps.length > 0 && (
        <div className="detail-section">
          <h2>Instructions</h2>
          <ol className="instruction-list">
            {instructionSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
};

export default RecipeDetailContent;
