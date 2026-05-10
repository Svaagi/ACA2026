const BaseDao = require("./BaseDao");

class RecipeDao extends BaseDao {
  /**
   * create(uuObject) -> uuObject
   * Adds default values before delegating to BaseDao.create.
   */
  create(uuObject) {
    return super.create({
      ...uuObject,
      tags: uuObject.tags || [],
      created_at: new Date().toISOString(),
    });
  }
}

module.exports = new RecipeDao();
