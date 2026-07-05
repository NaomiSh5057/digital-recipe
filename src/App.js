import React, { useState } from 'react';
import RecipeCard from './components/RecipeCard';
import MyFavorites from './components/MyFavorites';

export default function App() {
  const [recipes] = useState([
    { id: 1, name: 'שקשוקה', prepTime: '25 min', category: 'ארוחת בוקר' },
    { id: 2, name: 'חומוס ביתי', prepTime: '15 min', category: 'מטבלים' },
    { id: 3, name: 'עוף בתנור', prepTime: '90 min', category: 'מנה עיקרית' },
  ]);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const toggleFavorite = recipeId => {
    setFavoriteIds(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const favoriteRecipes = recipes.filter(recipe => favoriteIds.includes(recipe.id));

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>רשימת מתכונים</h1>
      <div style={{ display: 'grid', gap: 12, marginBottom: 30 }}>
        {recipes.map(r => (
          <RecipeCard
            key={r.id}
            {...r}
            isFavorite={favoriteIds.includes(r.id)}
            onToggleFavorite={() => toggleFavorite(r.id)}
          />
        ))}
      </div>

      <MyFavorites favoriteRecipes={favoriteRecipes} onToggleFavorite={toggleFavorite} />
    </div>
  );
}
