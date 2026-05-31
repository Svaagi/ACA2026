const express = require("express");
const router = express.Router();
const ingredientDao = require("../dao/ingredientDao");
const ERRORS = require("../constants/errors");
const { validateRequired } = require("../middleware/validate");

// POST /ingredient/create
router.post("/create", validateRequired(["name", "category"]), (req, res) => {
  const ingredient = ingredientDao.create(req.body);
  res.status(201).json(ingredient);
});

// GET /ingredient/get?id=...
router.get("/get", validateRequired(["id"], "query"), (req, res) => {
  const ingredient = ingredientDao.get({ id: req.query.id });
  if (!ingredient) return res.status(404).json(ERRORS.INGREDIENT_NOT_FOUND);
  res.json(ingredient);
});

// GET /ingredient/list?page=1&pageSize=10
router.get("/list", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  res.json(ingredientDao.list({ page, pageSize }));
});

// PUT /ingredient/update
router.put("/update", validateRequired(["id"]), (req, res) => {
  const updated = ingredientDao.update(req.body);
  if (!updated) return res.status(404).json(ERRORS.INGREDIENT_NOT_FOUND);
  res.json(updated);
});

// DELETE /ingredient/delete
router.delete("/delete", validateRequired(["id"]), (req, res) => {
  const deleted = ingredientDao.delete(req.body.id);
  if (!deleted) return res.status(404).json(ERRORS.INGREDIENT_NOT_FOUND);
  res.json({ message: "Ingredient deleted successfully." });
});

module.exports = router;
