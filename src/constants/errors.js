const ERRORS = {
  INVALID_DTO_IN: {
    code: "invalidDtoIn",
    message: "DtoIn is not valid.",
  },
  UNSUPPORTED_KEYS: {
    code: "unsupportedKeys",
    message: "DtoIn contains unsupported keys.",
  },
  RECIPE_NOT_FOUND: {
    code: "recipeNotFound",
    message: "Recipe not found.",
  },
  INGREDIENT_NOT_FOUND: {
    code: "ingredientNotFound",
    message: "Ingredient not found.",
  },
};

module.exports = ERRORS;
