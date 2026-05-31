import { Navigate, NavLink, Route, Routes } from 'react-router-dom';

import {
  IngredientDetailView,
  IngredientListView,
} from './features/ingredients';
import { RecipeDetailView, RecipeListView } from './features/recipes';

const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'nav-link nav-link-active' : 'nav-link';

const App = () => (
  <div className="app">
    <header className="nav">
      <span className="nav-brand">Recipe App</span>
      <nav className="nav-links">
        <NavLink to="/recipes" className={getNavLinkClass}>
          Recipes
        </NavLink>
        <NavLink to="/ingredients" className={getNavLinkClass}>
          Ingredients
        </NavLink>
      </nav>
    </header>

    <main className="content">
      <Routes>
        <Route path="/" element={<Navigate to="/recipes" replace />} />
        <Route path="/recipes" element={<RecipeListView />} />
        <Route path="/recipes/:id" element={<RecipeDetailView />} />
        <Route path="/ingredients" element={<IngredientListView />} />
        <Route path="/ingredients/:id" element={<IngredientDetailView />} />
      </Routes>
    </main>
  </div>
);

export default App;
