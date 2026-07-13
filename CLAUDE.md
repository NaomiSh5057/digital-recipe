# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A small React learning project ("ספר מתכונים דיגיטלי" — digital recipe book) built with Create React App. Text and UI are in Hebrew (RTL content, `lang="he"` in [public/index.html](public/index.html)). Purpose is educational: demonstrate basic client-side React development, component organization, and a clean UI — kept intentionally minimal.

## Commands

- `npm install` — install dependencies
- `npm start` — run the dev server (react-scripts, opens on localhost:3000)
- `npm test` — run tests via react-scripts (Jest + React Testing Library); no test files exist yet
- `npm run build` — production build

There is no lint script configured; CRA's built-in ESLint checks run as part of `npm start`/`npm run build`.

## Architecture

All app logic lives in [src/App.js](src/App.js), which owns all state and passes data/callbacks down to presentational components — there is no state management library or routing.

- **Recipes state**: hardcoded array of `{ id, name, prepTime, category }` in `App.js` (no backend/API).
- **Favorites**: `favoriteIds` array in `App.js`; `toggleFavorite` adds/removes an id. Derived `favoriteRecipes` is passed to [MyFavorites.jsx](src/components/MyFavorites.jsx).
- **Filtering**: `searchText`, `selectedCategory`, `quickOnly` state in `App.js` drive a `useMemo`-derived `filteredRecipes` list (matches on name/category text, exact category, and prep time ≤ 30 min for "quick"). Controls live in [RecipeFilter.jsx](src/components/RecipeFilter.jsx), a fully controlled component (all values/handlers passed as props).
- **RecipeCard** ([RecipeCard.jsx](src/components/RecipeCard.jsx)) is the shared display unit for a single recipe, reused both in the main filtered list and inside `MyFavorites` — it takes an `isFavorite` flag and `onToggleFavorite` callback regardless of context.
- Styling is done entirely via inline `style` objects defined per-component (no CSS files, no CSS-in-JS library, no design tokens/theme file) — follow this pattern when touching existing components rather than introducing a new styling approach.
