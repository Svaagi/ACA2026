// Ingredient schema definition
const ingredientSchema = {
  id: "string",            // generated unique code (UUID)
  name: "string",          // required
  category: "string",      // required — Maso | Zelenina | Ovocie | Mliecne | Korenie | Alkohol | Ostatne
  unit_default: "string",
  description: "string",
  allergen: "string",      // nullable — EU allergen classification
  is_vegan: "boolean",     // default: false
  substitute: "string",    // nullable
  image_url: "string",
};

module.exports = ingredientSchema;
