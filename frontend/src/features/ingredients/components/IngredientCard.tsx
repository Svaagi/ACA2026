import { Ingredient } from '../../../types';

interface IngredientCardProps {
  ingredient: Ingredient;
  onSelect: () => void;
}

const IngredientCard = ({ ingredient, onSelect }: IngredientCardProps) => (
  <button type="button" className="card ingredient-card" onClick={onSelect}>
    <div className="card-header">
      <h3 className="card-title">{ingredient.name}</h3>
    </div>
    <div className="card-meta">
      <span className="badge badge-blue">{ingredient.category}</span>
      {ingredient.isVegan && <span className="badge badge-green">Vegan</span>}
      {ingredient.allergen !== null && (
        <span className="badge badge-red">Allergen: {ingredient.allergen}</span>
      )}
    </div>
  </button>
);

export default IngredientCard;
