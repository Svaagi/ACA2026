const { v4: uuidv4 } = require("uuid");

/**
 * Generic in-memory DAO with full CRUD support.
 * Extend this class for each entity.
 */
class BaseDao {
  constructor() {
    this._store = [];
  }

  /**
   * create(uuObject) -> uuObject
   * Creates a new record with a generated UUID and saves it to the store.
   */
  create(uuObject) {
    const record = { ...uuObject, id: uuidv4() };
    this._store.push(record);
    return record;
  }

  /**
   * get(filter) -> uuObject | null
   * Returns the first record where all filter keys match.
   */
  get(filter) {
    return (
      this._store.find((item) =>
        Object.keys(filter).every((key) => item[key] === filter[key])
      ) || null
    );
  }

  /**
   * list(pageInfo) -> { itemList: [object], pageInfo: {} }
   * Returns a paginated list of all records.
   */
  list({ page = 1, pageSize = 10 } = {}) {
    const start = (page - 1) * pageSize;
    const itemList = this._store.slice(start, start + pageSize);
    return {
      itemList,
      pageInfo: { page, pageSize, total: this._store.length },
    };
  }

  /**
   * update(object) -> object | null
   * Finds a record by object.id and merges the new values into it.
   */
  update(object) {
    const index = this._store.findIndex((item) => item.id === object.id);
    if (index === -1) return null;
    this._store[index] = { ...this._store[index], ...object };
    return this._store[index];
  }

  /**
   * delete(id) -> boolean
   * Removes a record by id. Returns true if deleted, false if not found.
   */
  delete(id) {
    const index = this._store.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this._store.splice(index, 1);
    return true;
  }
}

module.exports = BaseDao;
