# Recipe App - Backend

Backend REST API pre spravu receptov a ingrediencii.

## Tech Stack
- Node.js + Express.js
- In-memory storage

## Struktura projektu

```
src/
  constants/errors.js         # Error kody
  middleware/validate.js      # Validacia dtoIn
  dao/BaseDao.js              # Genericka in-memory DAO trieda
  dao/recipeDao.js            # DAO pre recepty
  dao/ingredientDao.js        # DAO pre ingrediencie
  routes/recipe.js            # Endpointy /recipe/*
  routes/ingredient.js        # Endpointy /ingredient/*
  schemas/recipeSchema.js     # Schema receptu
  schemas/ingredientSchema.js # Schema ingrediencie
  index.js                    # Entry point
```

## Spustenie

```bash
npm install
npm start
```

Server bezi na http://localhost:3000

## API Endpointy

### Recipe

| Method | URL | Popis |
|--------|-----|-------|
| POST | /recipe/create | Vytvori novy recept |
| GET | /recipe/get?id= | Vrati recept podla ID |
| GET | /recipe/list | Zoznam receptov |
| PUT | /recipe/update | Aktualizuje recept |
| DELETE | /recipe/delete | Zmaze recept |

### Ingredient

| Method | URL | Popis |
|--------|-----|-------|
| POST | /ingredient/create | Vytvori novu ingredienciu |
| GET | /ingredient/get?id= | Vrati ingredienciu podla ID |
| GET | /ingredient/list | Zoznam ingrediencii |
| PUT | /ingredient/update | Aktualizuje ingredienciu |
| DELETE | /ingredient/delete | Zmaze ingredienciu |
