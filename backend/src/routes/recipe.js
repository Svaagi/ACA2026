const express = require("express");
const router = express.Router();
const recipeDao = require("../dao/recipeDao");
const ERRORS = require("../constants/errors");
const { validateRequired } = require("../middleware/validate");

// POST /recipe/create
router.post("/create", validateRequired(["name", "difficulty", "category"]), (req, res) => {
  const recipe = recipeDao.create(req.body);
  res.status(201).json(recipe);
});

// GET /recipe/get?id=...
router.get("/get", validateRequired(["id"], "query"), (req, res) => {
  const recipe = recipeDao.get({ id: req.query.id });
  if (!recipe) return res.status(404).json(ERRORS.RECIPE_NOT_FOUND);
  res.json(recipe);
});

// GET /recipe/list?page=1&pageSize=10
router.get("/list", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  res.json(recipeDao.list({ page, pageSize }));
});

// PUT /recipe/update
router.put("/update", validateRequired(["id"]), (req, res) => {
  const updated = recipeDao.update(req.body);
  if (!updated) return res.status(404).json(ERRORS.RECIPE_NOT_FOUND);
  res.json(updated);
});

// DELETE /recipe/delete
router.delete("/delete", validateRequired(["id"]), (req, res) => {
  const deleted = recipeDao.delete(req.body.id);
  if (!deleted) return res.status(404).json(ERRORS.RECIPE_NOT_FOUND);
  res.json({ message: "Recipe deleted successfully." });
});

module.exports = router;
