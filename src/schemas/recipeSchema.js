// Recipe schema definition
const recipeSchema = {
  id: "string",            // generated unique code (UUID)
  name: "string",          // required
  description: "string",
  instructions: "string",
  prep_time_minutes: "number",
  cook_time_minutes: "number",
  servings: "number",
  difficulty: "string",    // required — Easy | Medium | Hard
  category: "string",      // required — Predjedlo | Hlavne jedlo | Dezert | Polievka | Napoj
  cuisine: "string",
  image_url: "string",
  tags: "array",           // default: []
  created_at: "string",    // auto-generated ISO timestamp
};

module.exports = recipeSchema;
