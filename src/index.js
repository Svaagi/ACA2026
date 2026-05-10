const express = require("express");
const cors = require("cors");
const recipeRoutes = require("./routes/recipe");
const ingredientRoutes = require("./routes/ingredient");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/recipe", recipeRoutes);
app.use("/ingredient", ingredientRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Recipe App API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
