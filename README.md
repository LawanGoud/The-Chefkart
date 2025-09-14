
# Party Menu Selection App (ReactJS)

A single-page web app where users select dishes for a party from a categorized menu.

## Features
- **Tabs:** Starter, Main Course, Dessert, Sides (with per-tab selected counts)
- **Search:** Case-insensitive, scoped to the active category
- **Veg / Non-Veg toggles**
- **Dish cards:** Name, short description (truncated), image, **Add/Remove** pill, and **Ingredient** link
- **Selection summary:** Beige bar with total count and a black **Continue** button
- **Ingredient page:** Dish details + mock ingredient list with quantities

## Tech
- React 18 (functional components + Hooks)
- `react-router-dom@6` for navigation
- Mock JSON data (shape matches your provided data). If `dish.image` is `null`, the UI uses `dish.category.image` automatically.

## Getting Started
```bash
npm install
npm start
```
Open http://localhost:3000

## Project Structure
```
src/
  components/
    DishCard.js
    DishList.js
    Filters.js
  pages/
    IngredientPage.js
  data/
    mockDishes.js
  App.js
  App.css
  index.js
public/
  index.html
```

## Notes
- All components use React Hooks, no local storage/persistence needed.
- Images come from the dataset; a tiny local fallback is used only if both `dish.image` and `dish.category.image` are missing.
- The UI is tuned to match the provided reference screens.
