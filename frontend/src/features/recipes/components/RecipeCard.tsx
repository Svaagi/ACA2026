import { DIFFICULTY_BADGE_CLASS } from '../../../constants';
import { Recipe } from '../../../types';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: () => void;
}

const RecipeCard = ({ recipe, onSelect }: RecipeCardProps) => {
  const totalTime = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);
  const badgeClass = DIFFICULTY_BADGE_CLASS[recipe.difficulty] ?? 'badge-blue';

  return (
    <button type="button" className="card recipe-card" onClick={onSelect}>
      <div className="card-header">
        <h3 className="card-title">{recipe.name}</h3>
        <span className={`badge ${badgeClass}`}>{recipe.difficulty}</span>
      </div>
      <div className="card-meta">
        <span className="badge badge-blue">{recipe.category}</span>
        {totalTime > 0 && <span className="card-time">{totalTime} min</span>}
      </div>
    </button>
  );
};

export default RecipeCard;
