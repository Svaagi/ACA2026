const ERRORS = require("../constants/errors");

/**
 * Middleware that validates required fields in req.body or req.query.
 * @param {string[]} requiredFields - Fields that must be present
 * @param {string} source - "body" or "query"
 */
const validateRequired = (requiredFields, source = "body") => {
  return (req, res, next) => {
    const data = source === "query" ? req.query : req.body;
    const missingKeyMap = {};

    requiredFields.forEach((field) => {
      if (data[field] === undefined || data[field] === null || data[field] === "") {
        missingKeyMap[field] = true;
      }
    });

    if (Object.keys(missingKeyMap).length > 0) {
      return res.status(400).json({
        ...ERRORS.INVALID_DTO_IN,
        params: { missingKeyMap },
      });
    }

    next();
  };
};

module.exports = { validateRequired };
