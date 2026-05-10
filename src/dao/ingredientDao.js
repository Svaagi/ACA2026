const BaseDao = require("./BaseDao");

class IngredientDao extends BaseDao {
  /**
   * create(uuObject) -> uuObject
   * Adds default values before delegating to BaseDao.create.
   */
  create(uuObject) {
    return super.create({
      ...uuObject,
      allergen: uuObject.allergen || null,
      is_vegan: uuObject.is_vegan || false,
      substitute: uuObject.substitute || null,
    });
  }
}

module.exports = new IngredientDao();
